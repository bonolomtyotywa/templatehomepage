from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    # render a template that greets the user
    return render_template('hello.html', name='bonolo')

if __name__ == '__main__':
    app.run(debug=True)
