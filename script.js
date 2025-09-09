xml

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8" />

    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <title>Student Portfolio</title>

    <style>

        body {

            font-family: Arial, sans-serif;

            margin: 0;

            background-color: #f4f4f4;

            color: #333;

        }

        header {

            background-color: #282c34;

            color: white;

            padding: 1rem;

            text-align: center;

        }

        nav {

            margin-top: 1rem;

        }

        nav button {

            background-color: #444;

            color: white;

            border: none;

            padding: 10px 15px;

            cursor: pointer;

            margin: 0 5px;

        }

        nav button.active {

            background-color: #61dafb;

            color: #282c34;

        }

        section {

            max-width: 900px;

            margin: 20px auto;

            padding: 20px;

            background: white;

            border-radius: 5px;

            box-shadow: 0 0 5px #ccc;

            display: none;

        }

        section.active {

            display: block;

        }

        h2 {

            border-bottom: 2px solid #61dafb;

            padding-bottom: 5px;

        }

        .skills ul {

            list-style-type: none;

            padding: 0;

        }

        .skills li {

            margin: 10px 0;

        }

        .projects ul {

            list-style-type: none;

            padding: 0;

        }

        .projects li {

            margin: 15px 0;

        }

        footer {

            text-align: center;

            padding: 15px;

            background-color: #282c34;

            color: white;

            position: fixed;

            width: 100%;

            bottom: 0;

        }

    </style>

</head>

<body>

    <header>

        <h1>John Doe</h1>

        <p>Student Portfolio</p>

        <nav>

            <button class="tab-btn active" data-target="about">About Me</button>

            <button class="tab-btn" data-target="skills">Skills</button>

            <button class="tab-btn" data-target="projects">Projects</button>

        </nav>

    </header>

    <main>

        <section id="about" class="active">

            <h2>About Me</h2>

            <p>Hello! I am John, a passionate student learning web development and programming. I enjoy building projects and improving my coding skills.</p>

        </section>

        <section id="skills">

            <h2>Skills</h2>

            <ul>

                <li>HTML, CSS, JavaScript</li>

                <li>Python, Java</li>

                <li>React and Node.js (basic)</li>

            </ul>

        </section>

        <section id="projects">

            <h2>Projects</h2>

            <ul>

                <li>

                    <strong>Portfolio Website</strong> - A personal portfolio website built with HTML, CSS and JavaScript.

                </li>

                <li>

                    <strong>ToDo App</strong> - A simple todo list application using JavaScript.

                </li>

                <li>

                    <strong>Calculator</strong> - A basic calculator web app.

                </li>

            </ul>

        </section>

    </main>

    <footer>

        &copy; 2025 John Doe | Contact: john@example.com

    </footer>

    <script>

        const buttons = document.querySelectorAll('.tab-btn');

        const sections = document.querySelectorAll('section');

        buttons.forEach(button => {

            button.addEventListener('click', () => {

                buttons.forEach(btn => btn.classList.remove('active'));

                sections.forEach(section => section.classList.remove('active'));

                button.classList.add('active');

                document.getElementById(button.getAttribute('data-target')).classList.add('active');

            });

        });

    </script>

</body>

</html>