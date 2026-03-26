const mysql = require('mysql2');
const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'studyflow_db'
});

const promisePool = pool.promise();

async function seedDataScience() {
    try {
        console.log('Inserting Data Science Topics...');
        // Insert Topics
        const topics = [
            [2001, 'Python for DS', 100, 100, 'Core', 'Data Science', 'Beginner', 'Python Basics', 1, '4 hours', 
                JSON.stringify([{ type: 'doc', title: 'Python Docs', url: 'https://docs.python.org/' }]), 
                JSON.stringify([{ q: 'What is pandas?', options: ['A bear', 'A data analysis library in Python', 'A game', 'A web framework'], correct: 1 }])
            ],
            [2002, 'Data Manipulation', 250, 100, 'Core', 'Data Science', 'Intermediate', 'Pandas & NumPy', 2, '5 hours', 
                JSON.stringify([{ type: 'doc', title: 'Pandas Guide', url: 'https://pandas.pydata.org/docs/' }]), 
                JSON.stringify([{ q: 'Which method reads a CSV in pandas?', options: ['open_csv()', 'read_csv()', 'load_csv()', 'get_csv()'], correct: 1 }])
            ],
            [2003, 'Data Visualization', 400, 100, 'Core', 'Data Science', 'Intermediate', 'Matplotlib & Seaborn', 2, '3 hours', 
                JSON.stringify([{ type: 'video', title: 'Matplotlib Intro', url: 'https://www.youtube.com/watch?v=aq5ySlBvXv4' }]), 
                JSON.stringify([{ q: 'Which library is primarily used for Data Visualization in Python?', options: ['Django', 'Matplotlib', 'Flask', 'Numpy'], correct: 1 }])
            ],
            [2004, 'Machine Learning Basics', 250, 250, 'Advanced', 'Data Science', 'Advanced', 'Scikit-Learn', 4, '8 hours', 
                JSON.stringify([{ type: 'doc', title: 'Scikit-Learn', url: 'https://scikit-learn.org/stable/' }]), 
                JSON.stringify([{ q: 'Which algorithm is used for Classification?', options: ['Linear Regression', 'Logistic Regression', 'K-Means', 'PCA'], correct: 1 }])
            ],
            [2005, 'Deep Learning Basics', 400, 250, 'Advanced', 'Data Science', 'Expert', 'Neural Networks', 5, '10 hours', 
                JSON.stringify([{ type: 'video', title: 'Intro to DL', url: 'https://www.youtube.com/watch?v=aircAruvnKk' }]), 
                JSON.stringify([{ q: 'What is a perceptron?', options: ['A single-layer neural network', 'A robot', 'A database', 'A programming language'], correct: 0 }])
            ]
        ];

        for(let t of topics) {
            await promisePool.query('INSERT IGNORE INTO topics (id, label, x, y, category, subject, level, topic_name, difficulty_score, estimated_time, resources, questions) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', t);
        }

        console.log('Inserting Dependencies...');
        const deps = [
            [2002, 2001],
            [2003, 2002],
            [2004, 2002],
            [2005, 2004]
        ];

        for(let d of deps) {
            await promisePool.query('INSERT IGNORE INTO topic_dependencies (topic_id, prerequisite_id) VALUES (?, ?)', d);
        }

        console.log('Data Science roadmap successfully added to database.');
    } catch (e) {
        console.error('Error seeding Data Science:', e);
    } finally {
        pool.end();
    }
}

seedDataScience();
