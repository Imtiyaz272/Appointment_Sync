"""
PLANT DISEASE DETECTION - FROM SCRATCH
Models: CNN, Autoencoder, GAN
Dataset: PlantVillage (Auto-downloaded)

Install: pip install numpy matplotlib pillow kagglehub scikit-learn
"""

import numpy as np
import matplotlib.pyplot as plt
from PIL import Image
import os
import kagglehub
from sklearn.model_selection import train_test_split
import time

print("=" * 60)
print("PLANT DISEASE DETECTION - FROM SCRATCH")
print("=" * 60)

# ============================================================================
# 1. DATASET LOADING
# ============================================================================
print("\n[1/6] Loading Dataset...")

path = kagglehub.dataset_download("abdallahalidev/plantvillage-dataset")
dataset_path = None
for root, dirs, files in os.walk(path):
    if 'color' in root.lower():
        dataset_path = root
        break
if dataset_path is None:
    dataset_path = path

def load_dataset(data_path, img_size=(64, 64), max_per_class=200):
    images, labels, class_names = [], [], []
    class_dirs = sorted([d for d in os.listdir(data_path)
                        if os.path.isdir(os.path.join(data_path, d))])

    for idx, class_name in enumerate(class_dirs):
        class_path = os.path.join(data_path, class_name)
        class_images = [f for f in os.listdir(class_path)
                       if f.lower().endswith(('.jpg', '.jpeg', '.png'))][:max_per_class]

        for img_name in class_images:
            try:
                img = Image.open(os.path.join(class_path, img_name)).convert('RGB')
                img_array = np.array(img.resize(img_size)) / 255.0
                images.append(img_array)
                labels.append(idx)
            except:
                continue

        class_names.append(class_name)

    return np.array(images), np.array(labels), class_names

X, y, class_names = load_dataset(dataset_path)
num_classes = len(class_names)
print(f"Loaded: {X.shape[0]} images, {num_classes} classes, Shape: {X.shape[1:]}")

# Split dataset
X_train, X_temp, y_train, y_temp = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)
X_val, X_test, y_val, y_test = train_test_split(X_temp, y_temp, test_size=0.5, random_state=42, stratify=y_temp)

def one_hot_encode(labels, num_classes):
    one_hot = np.zeros((labels.shape[0], num_classes))
    one_hot[np.arange(labels.shape[0]), labels] = 1
    return one_hot

y_train_oh = one_hot_encode(y_train, num_classes)
y_val_oh = one_hot_encode(y_val, num_classes)
y_test_oh = one_hot_encode(y_test, num_classes)

print(f"Train: {len(X_train)}, Val: {len(X_val)}, Test: {len(X_test)}")

# ============================================================================
# 2. ACTIVATION FUNCTIONS
# ============================================================================
print("\n[2/6] Defining Activation Functions...")

class Act:
    @staticmethod
    def relu(x):
        return np.maximum(0, x)

    @staticmethod
    def relu_grad(x):
        return (x > 0).astype(float)

    @staticmethod
    def sigmoid(x):
        return 1 / (1 + np.exp(-np.clip(x, -500, 500)))

    @staticmethod
    def sigmoid_grad(x):
        s = Act.sigmoid(x)
        return s * (1 - s)

    @staticmethod
    def softmax(x):
        exp_x = np.exp(x - np.max(x, axis=1, keepdims=True))
        return exp_x / np.sum(exp_x, axis=1, keepdims=True)

    @staticmethod
    def tanh(x):
        return np.tanh(x)

    @staticmethod
    def tanh_grad(x):
        return 1 - np.tanh(x) ** 2

# ============================================================================
# 3. LAYER CLASSES
# ============================================================================

class ConvLayer:
    def __init__(self, num_filters, filter_size, in_channels, stride=1, padding=0):
        self.num_filters = num_filters
        self.filter_size = filter_size
        self.in_channels = in_channels
        self.stride = stride
        self.padding = padding
        self.filters = np.random.randn(num_filters, filter_size, filter_size, in_channels) * 0.1
        self.biases = np.zeros((num_filters, 1))

    def forward(self, input_data):
        self.input = input_data
        batch_size, h, w, c = input_data.shape

        if self.padding > 0:
            input_padded = np.pad(input_data, ((0,0), (self.padding,self.padding),
                                               (self.padding,self.padding), (0,0)), mode='constant')
        else:
            input_padded = input_data

        out_h = (h + 2*self.padding - self.filter_size) // self.stride + 1
        out_w = (w + 2*self.padding - self.filter_size) // self.stride + 1
        output = np.zeros((batch_size, out_h, out_w, self.num_filters))

        for b in range(batch_size):
            for f in range(self.num_filters):
                for i in range(out_h):
                    for j in range(out_w):
                        h_start = i * self.stride
                        w_start = j * self.stride
                        receptive = input_padded[b, h_start:h_start+self.filter_size,
                                                w_start:w_start+self.filter_size, :]
                        output[b, i, j, f] = np.sum(receptive * self.filters[f]) + self.biases[f]

        return output

    def backward(self, grad, lr):
        batch_size, h, w, c = self.input.shape
        _, out_h, out_w, _ = grad.shape

        input_grad = np.zeros_like(self.input)
        filters_grad = np.zeros_like(self.filters)
        biases_grad = np.sum(grad, axis=(0,1,2)).reshape(-1, 1)

        if self.padding > 0:
            input_padded = np.pad(self.input, ((0,0), (self.padding,self.padding),
                                              (self.padding,self.padding), (0,0)), mode='constant')
            input_grad_padded = np.zeros_like(input_padded)
        else:
            input_padded = self.input
            input_grad_padded = input_grad

        for b in range(batch_size):
            for f in range(self.num_filters):
                for i in range(out_h):
                    for j in range(out_w):
                        h_start = i * self.stride
                        w_start = j * self.stride
                        filters_grad[f] += input_padded[b, h_start:h_start+self.filter_size,
                                                       w_start:w_start+self.filter_size, :] * grad[b,i,j,f]
                        input_grad_padded[b, h_start:h_start+self.filter_size,
                                         w_start:w_start+self.filter_size, :] += self.filters[f] * grad[b,i,j,f]

        self.filters -= lr * filters_grad / batch_size
        self.biases -= lr * biases_grad / batch_size

        if self.padding > 0:
            input_grad = input_grad_padded[:, self.padding:-self.padding, self.padding:-self.padding, :]
        else:
            input_grad = input_grad_padded

        return input_grad

class MaxPoolLayer:
    def __init__(self, pool_size=2, stride=2):
        self.pool_size = pool_size
        self.stride = stride

    def forward(self, input_data):
        self.input = input_data
        batch_size, h, w, c = input_data.shape
        out_h = (h - self.pool_size) // self.stride + 1
        out_w = (w - self.pool_size) // self.stride + 1
        output = np.zeros((batch_size, out_h, out_w, c))
        self.max_indices = np.zeros((batch_size, out_h, out_w, c, 2), dtype=int)

        for b in range(batch_size):
            for i in range(out_h):
                for j in range(out_w):
                    h_start = i * self.stride
                    w_start = j * self.stride
                    for ch in range(c):
                        pool = input_data[b, h_start:h_start+self.pool_size, w_start:w_start+self.pool_size, ch]
                        output[b, i, j, ch] = np.max(pool)
                        max_idx = np.unravel_index(np.argmax(pool), pool.shape)
                        self.max_indices[b, i, j, ch] = [h_start + max_idx[0], w_start + max_idx[1]]

        return output

    def backward(self, grad):
        input_grad = np.zeros_like(self.input)
        batch_size, out_h, out_w, c = grad.shape

        for b in range(batch_size):
            for i in range(out_h):
                for j in range(out_w):
                    for ch in range(c):
                        h_max, w_max = self.max_indices[b, i, j, ch]
                        input_grad[b, h_max, w_max, ch] += grad[b, i, j, ch]

        return input_grad

class DenseLayer:
    def __init__(self, input_size, output_size):
        self.weights = np.random.randn(input_size, output_size) * np.sqrt(2.0/input_size)
        self.biases = np.zeros((1, output_size))

    def forward(self, x):
        self.input = x
        return np.dot(x, self.weights) + self.biases

    def backward(self, grad, lr):
        weights_grad = np.dot(self.input.T, grad)
        input_grad = np.dot(grad, self.weights.T)
        self.weights -= lr * weights_grad / self.input.shape[0]
        self.biases -= lr * np.sum(grad, axis=0, keepdims=True) / self.input.shape[0]
        return input_grad

# ============================================================================
# 4. CNN MODEL
# ============================================================================
print("\n[3/6] Building CNN...")

class CNN:
    def __init__(self, num_classes):
        self.conv1 = ConvLayer(16, 3, 3, 1, 1) # 3 input channels (RGB)
        self.pool1 = MaxPoolLayer(2, 2)
        self.conv2 = ConvLayer(32, 3, 16, 1, 1) # 16 input channels from conv1
        self.pool2 = MaxPoolLayer(2, 2)
        self.fc1 = DenseLayer(16*16*32, 128)
        self.fc2 = DenseLayer(128, num_classes)

        # Calculate parameters for first layer
        conv1_params = 16 * 3 * 3 * 3 + 16
        print(f"\nCNN First Layer Parameters:")
        print(f" Conv1: 16 filters × (3×3×3 channels) + 16 biases = {conv1_params}")

    def forward(self, x):
        x = Act.relu(self.conv1.forward(x))
        x = self.pool1.forward(x)
        x = Act.relu(self.conv2.forward(x))
        x = self.pool2.forward(x)
        x = x.reshape(x.shape[0], -1)
        x = Act.relu(self.fc1.forward(x))
        return Act.softmax(self.fc2.forward(x))

    def train_step(self, x, y_true, lr):
        # Forward pass - store intermediate values
        x1 = self.conv1.forward(x)
        x1_relu = Act.relu(x1)
        x2 = self.pool1.forward(x1_relu)
        x3 = self.conv2.forward(x2)
        x3_relu = Act.relu(x3)
        x4 = self.pool2.forward(x3_relu)
        x4_flat = x4.reshape(x4.shape[0], -1)
        x5 = self.fc1.forward(x4_flat)
        x5_relu = Act.relu(x5)
        x6 = self.fc2.forward(x5_relu)
        y_pred = Act.softmax(x6)

        loss = -np.sum(y_true * np.log(y_pred + 1e-8)) / x.shape[0]
        acc = np.mean(np.argmax(y_pred, axis=1) == np.argmax(y_true, axis=1))

        # Backward pass
        grad = (y_pred - y_true)
        grad = self.fc2.backward(grad, lr)
        grad = grad * (x5 > 0) # ReLU gradient
        grad = self.fc1.backward(grad, lr)
        grad = grad.reshape(-1, 16, 16, 32)
        grad = self.pool2.backward(grad)
        grad = grad * (x3 > 0) # ReLU gradient
        grad = self.conv2.backward(grad, lr)
        grad = self.pool1.backward(grad)
        grad = grad * (x1 > 0) # ReLU gradient
        self.conv1.backward(grad, lr)

        return loss, acc

cnn = CNN(num_classes)

print("\nTraining CNN (5 epochs)...")
for epoch in range(5):
    losses, accs = [], []
    for i in range(0, len(X_train), 16):
        X_batch = X_train[i:i+16]
        y_batch = y_train_oh[i:i+16]
        loss, acc = cnn.train_step(X_batch, y_batch, 0.001)
        losses.append(loss)
        accs.append(acc)

    # Validation
    val_pred = cnn.forward(X_val[:100])
    val_acc = np.mean(np.argmax(val_pred, axis=1) == y_val[:100])
    print(f"Epoch {epoch+1}/5 - Loss: {np.mean(losses):.4f} - Acc: {np.mean(accs):.4f} - Val Acc: {val_acc:.4f}")

# Test CNN
test_pred = cnn.forward(X_test)
test_acc = np.mean(np.argmax(test_pred, axis=1) == y_test)
print(f"\n✓ CNN Test Accuracy: {test_acc:.4f}")

# ============================================================================
# 5. AUTOENCODER MODEL
# ============================================================================
print("\n[4/6] Building Autoencoder...")

class Autoencoder:
    def __init__(self):
        self.enc1 = DenseLayer(12288, 512)
        self.enc2 = DenseLayer(512, 256)
        self.dec1 = DenseLayer(256, 512)
        self.dec2 = DenseLayer(512, 12288)

        # Parameters for first layer
        enc1_params = 12288 * 512 + 512
        print(f"\nAutoencoder First Layer Parameters:")
        print(f" Encoder FC1: 12288 × 512 + 512 biases = {enc1_params}")

    def encode(self, x):
        return self.enc2.forward(Act.relu(self.enc1.forward(x)))

    def decode(self, x):
        return Act.sigmoid(self.dec2.forward(Act.relu(self.dec1.forward(x))))

    def forward(self, x):
        encoded = self.encode(x)
        decoded = self.decode(encoded)
        return decoded, encoded

    def train_step(self, x, lr):
        x_flat = x.reshape(x.shape[0], -1)
        decoded, encoded = self.forward(x_flat)
        loss = np.mean((x_flat - decoded) ** 2)

        grad = 2 * (decoded - x_flat) / x_flat.size
        grad = grad * Act.sigmoid_grad(self.dec2.input)
        grad = self.dec2.backward(grad, lr)
        grad = grad * (self.dec1.input > 0)
        grad = self.dec1.backward(grad, lr)
        grad = self.enc2.backward(grad, lr)
        grad = grad * (self.enc1.input > 0)
        self.enc1.backward(grad, lr)

        return loss

autoencoder = Autoencoder()

print("\nTraining Autoencoder (5 epochs)...")
for epoch in range(5):
    losses = []
    for i in range(0, len(X_train), 16):
        loss = autoencoder.train_step(X_train[i:i+16], 0.001)
        losses.append(loss)
    print(f"Epoch {epoch+1}/5 - Loss: {np.mean(losses):.6f}")

# Extract features and train classifier
print("\nExtracting features...")
X_train_enc = np.vstack([autoencoder.encode(X_train[i:i+16].reshape(X_train[i:i+16].shape[0], -1))
                         for i in range(0, len(X_train), 16)])
X_test_enc = np.vstack([autoencoder.encode(X_test[i:i+16].reshape(X_test[i:i+16].shape[0], -1))
                        for i in range(0, len(X_test), 16)])

class Classifier:
    def __init__(self, input_size, num_classes):
        self.fc1 = DenseLayer(input_size, 128)
        self.fc2 = DenseLayer(128, num_classes)

    def forward(self, x):
        return Act.softmax(self.fc2.forward(Act.relu(self.fc1.forward(x))))

    def train_step(self, x, y_true, lr):
        y_pred = self.forward(x)
        loss = -np.sum(y_true * np.log(y_pred + 1e-8)) / x.shape[0]
        acc = np.mean(np.argmax(y_pred, axis=1) == np.argmax(y_true, axis=1))

        grad = (y_pred - y_true)
        grad = self.fc2.backward(grad, lr)
        grad = grad * (self.fc1.input > 0)
        self.fc1.backward(grad, lr)

        return loss, acc

ae_clf = Classifier(256, num_classes)

print("\nTraining Classifier on Encoded Features (5 epochs)...")
for epoch in range(5):
    losses, accs = [], []
    for i in range(0, len(X_train_enc), 32):
        loss, acc = ae_clf.train_step(X_train_enc[i:i+32], y_train_oh[i:i+32], 0.001)
        losses.append(loss)
        accs.append(acc)
    print(f"Epoch {epoch+1}/5 - Loss: {np.mean(losses):.4f} - Acc: {np.mean(accs):.4f}")

# Test Autoencoder Classifier
test_pred = ae_clf.forward(X_test_enc)
test_acc = np.mean(np.argmax(test_pred, axis=1) == y_test)
print(f"\n✓ Autoencoder+Classifier Test Accuracy: {test_acc:.4f}")

# ============================================================================
# 6. GAN MODEL
# ============================================================================
print("\n[5/6] Building GAN...")

class Generator:
    def __init__(self):
        self.fc1 = DenseLayer(100, 256)
        self.fc2 = DenseLayer(256, 512)
        self.fc3 = DenseLayer(512, 12288)

        # Parameters for first layer
        gen_params = 100 * 256 + 256
        print(f"\nGAN Generator First Layer Parameters:")
        print(f" FC1: 100 × 256 + 256 biases = {gen_params}")

    def forward(self, noise):
        return Act.tanh(self.fc3.forward(Act.relu(self.fc2.forward(Act.relu(self.fc1.forward(noise))))))

    def backward(self, grad, lr):
        grad = grad * Act.tanh_grad(self.fc3.input)
        grad = self.fc3.backward(grad, lr)
        grad = grad * (self.fc2.input > 0)
        grad = self.fc2.backward(grad, lr)
        grad = grad * (self.fc1.input > 0)
        self.fc1.backward(grad, lr)

class Discriminator:
    def __init__(self):
        self.fc1 = DenseLayer(12288, 512)
        self.fc2 = DenseLayer(512, 256)
        self.fc3 = DenseLayer(256, 1)

    def forward(self, x):
        return Act.sigmoid(self.fc3.forward(Act.relu(self.fc2.forward(Act.relu(self.fc1.forward(x))))))

    def backward(self, grad, lr):
        grad = grad * Act.sigmoid_grad(self.fc3.input)
        grad = self.fc3.backward(grad, lr)
        grad = grad * (self.fc2.input > 0)
        grad = self.fc2.backward(grad, lr)
        grad = grad * (self.fc1.input > 0)
        return self.fc1.backward(grad, lr)

generator = Generator()
discriminator = Discriminator()

print("\nTraining GAN (3 epochs)...")
for epoch in range(3):
    d_losses, g_losses = [], []
    for i in range(0, len(X_train), 16):
        real_imgs = X_train[i:i+16].reshape(16, -1) * 2 - 1

        # Train Discriminator
        real_out = discriminator.forward(real_imgs)
        d_loss_real = -np.mean(np.log(real_out + 1e-8))
        discriminator.backward(-(1/(real_out+1e-8))/16, 0.0002)

        noise = np.random.randn(16, 100)
        fake_imgs = generator.forward(noise)
        fake_out = discriminator.forward(fake_imgs)
        d_loss_fake = -np.mean(np.log(1-fake_out+1e-8))
        discriminator.backward((1/(1-fake_out+1e-8))/16, 0.0002)

        # Train Generator
        noise = np.random.randn(16, 100)
        fake_imgs = generator.forward(noise)
        fake_out = discriminator.forward(fake_imgs)
        g_loss = -np.mean(np.log(fake_out+1e-8))
        d_grad = discriminator.backward(-(1/(fake_out+1e-8))/16, 0)
        generator.backward(d_grad, 0.0002)

        d_losses.append(d_loss_real + d_loss_fake)
        g_losses.append(g_loss)

    print(f"Epoch {epoch+1}/3 - D Loss: {np.mean(d_losses):.4f} - G Loss: {np.mean(g_losses):.4f}")

# Generate synthetic images
print("\nGenerating synthetic images...")
synthetic = np.array([((generator.forward(np.random.randn(1, 100))+1)/2).reshape(64,64,3) for _ in range(500)])

# Augment training data
X_train_aug = np.concatenate([X_train, synthetic[:len(X_train)//4]])
y_train_aug = np.concatenate([y_train, np.random.randint(0, num_classes, len(X_train)//4)])
y_train_aug_oh = one_hot_encode(y_train_aug, num_classes)

# Train classifier on augmented data
gan_clf = CNN(num_classes)
print("\nTraining GAN Classifier on Augmented Data (5 epochs)...")
for epoch in range(5):
    losses, accs = [], []
    for i in range(0, len(X_train_aug), 16):
        X_batch = X_train_aug[i:i+16]
        y_batch = y_train_aug_oh[i:i+16]
        loss, acc = gan_clf.train_step(X_batch, y_batch, 0.001)
        losses.append(loss)
        accs.append(acc)
    print(f"Epoch {epoch+1}/5 - Loss: {np.mean(losses):.4f} - Acc: {np.mean(accs):.4f}")

# Test GAN Classifier
test_pred = gan_clf.forward(X_test)
test_acc = np.mean(np.argmax(test_pred, axis=1) == y_test)
print(f"\n✓ GAN Classifier Test Accuracy: {test_acc:.4f}")

# ============================================================================
# 7. PERFORMANCE METRICS
# ====================================