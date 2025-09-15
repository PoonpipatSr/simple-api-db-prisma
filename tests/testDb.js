const conn = require('../configs/pool');

// Use async/await with the promise-based pool
async function getAllSubjects() {
    const [result] = await conn.query('SELECT * FROM subjects');
    console.log(result);
}

async function getSubjectById(id) {
    console.log('Search for id:' + id);
    console.log('------------------------');
    const oneRow = await conn.query('SELECT * FROM subjects where id = ?', [id]);
    console.log(oneRow);
    console.log('------------------------');
    console.log(oneRow[0][0]);
}

async function addSubject(subject) {    //preparing data to be inserted
    const added = await conn.query("INSERT INTO subjects (subject_code, subject_title" +
        ", credit) " + "VALUES (?, ?, ?)",
        [subject.code, subject.title, subject.credit]);
    if (added[0].insertId > 0) {
        console.log("Added successfully");
        console.log(added);
    }
}

(async () => {
    try {
        await addSubject({code: 'INT-959', title: 'SQL for Data Science', credit: 3});
        // await getSubjectById(1);
        // await getSubjectById(99);
        // await getAllSubjects();
    } catch (err) {
        console.error(err);
    } finally {        // If this is a standalone test script, close the pool
        await conn.end();
    }
})();
