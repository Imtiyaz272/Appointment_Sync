# -*- coding: utf-8 -*-
import os, json, glob, datetime
from jinja2 import Template

def collect_test_results(folder):
    """Parse all test result logs under sqm_reports"""
    results = []
    for file in glob.glob(os.path.join(folder, "*.txt")):
        with open(file, encoding="utf-8") as f:
            content = f.read()
            status = "PASS" if "✅" in content or "OK" in content else "FAIL"
            results.append({
                "name": os.path.basename(file),
                "status": status,
                "details": content.strip()[:400] + "..."
            })
    return results

def check_screenshots(folder="screenshots"):
    shots = glob.glob(os.path.join(folder, "*.png"))
    return len(shots), shots

def generate_html_report(results, screenshots, output_file):
    passed = sum(1 for r in results if r["status"] == "PASS")
    total = len(results)
    score = round((passed / total) * 100, 2) if total else 0

    template = Template("""
    <html>
    <head>
        <meta charset="utf-8">
        <title>AppointmentSync – SQM Quality Control Report</title>
        <style>
            body { font-family: Segoe UI, sans-serif; margin: 40px; background:#fafafa; }
            h1 { color:#6a1b9a; }
            table { border-collapse: collapse; width:100%; margin-top:20px; }
            th, td { border:1px solid #ddd; padding:10px; text-align:left; }
            th { background:#7c3aed; color:white; }
            .pass { color:green; font-weight:bold; }
            .fail { color:red; font-weight:bold; }
            .footer { margin-top:40px; font-size:14px; color:#555; }
        </style>
    </head>
    <body>
        <h1>🧠 AppointmentSync – Quality Control Report</h1>
        <p><strong>Date:</strong> {{ date }}</p>
        <p><strong>Overall Quality Score:</strong> {{ score }}%</p>

        <table>
            <tr><th>Test File</th><th>Status</th><th>Details</th></tr>
            {% for r in results %}
            <tr>
                <td>{{ r.name }}</td>
                <td class="{{ 'pass' if r.status=='PASS' else 'fail' }}">{{ r.status }}</td>
                <td>{{ r.details }}</td>
            </tr>
            {% endfor %}
        </table>

        <h2>📸 Screenshots ({{ screenshots|length }})</h2>
        <div>
            {% for s in screenshots[:10] %}
                <img src="../{{ s }}" width="250" style="margin:6px;border:2px solid #ccc;border-radius:8px;">
            {% endfor %}
        </div>

        <div class="footer">
            Generated automatically by <b>STQA FA-2 | Quality Control Stage</b>
        </div>
    </body>
    </html>
    """)

    html = template.render(
        date=datetime.datetime.now().strftime("%d %B %Y, %I:%M %p"),
        score=score,
        results=results,
        screenshots=screenshots
    )
    with open(output_file, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"✅ HTML Report generated at: {output_file}")

def main():
    os.makedirs("sqm_reports", exist_ok=True)
    results = collect_test_results("sqm_reports")
    shot_count, shots = check_screenshots("screenshots")
    print(f"📊 Found {len(results)} test reports and {shot_count} screenshots.")

    # Save summary JSON
    with open("sqm_reports/summary.json", "w", encoding="utf-8") as f:
        json.dump({"results": results, "screenshots": shots}, f, indent=4)

    generate_html_report(results, shots, "sqm_reports/final_quality_control.html")
    print("\n🎉 SQM Stage 3 – Quality Control Completed Successfully!\n")

if __name__ == "__main__":
    main()
