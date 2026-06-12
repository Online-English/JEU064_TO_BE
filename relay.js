// relay.js
const questionsData = { "affirmative": [], "negative": [], "interrogative": [], "short": [] };

const baseStates = [
    { textSing: "happy today", textPlur: "happy today", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "heureux" },
    { textSing: "at school", textPlur: "at school", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "à l'école" },
    { textSing: "a student", textPlur: "students", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "étudiant" },
    { textSing: "late for class", textPlur: "late for class", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "en retard" },
    { textSing: "in the kitchen", textPlur: "in the kitchen", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "dans la cuisine" },
    { textSing: "tired after work", textPlur: "tired after work", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "fatigué" },
    { textSing: "ready to go", textPlur: "ready to go", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "prêt" },
    { textSing: "from London", textPlur: "from London", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "de Londres" },
    { textSing: "very hungry", textPlur: "very hungry", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "affamé" },
    { textSing: "a good doctor", textPlur: "good doctors", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "médecin" },
    { textSing: "cold outside", textPlur: "cold inside", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "froid" },
    { textSing: "busy right now", textPlur: "busy right now", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "occupé" },
    { textSing: "afraid of spiders", textPlur: "afraid of spiders", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "peur" },
    { textSing: "at the library", textPlur: "at the library", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "à la bibliothèque" },
    { textSing: "an English teacher", textPlur: "English teachers", answerSing: "is", answerPlur: "are", answerI: "am", negSing: "isn't", negPlur: "aren't", negI: "am not", french: "professeur d'anglais" }
];

const subjectsSingular3rd = ["He", "She", "It", "Tom", "Sarah", "The cat", "My brother", "The teacher", "My mom", "Alex"];
const subjectsOtherPersons = ["I", "You", "We", "They", "My friends", "The students"];

// 1. AFFIRMATIF (150 Qs)
for (let i = 0; i < 75; i++) {
    let sub = subjectsSingular3rd[i % subjectsSingular3rd.length]; let state = baseStates[i % baseStates.length];
    questionsData.affirmative.push({ text: `${sub} ... (be) ${state.textSing}.`, answer: state.answerSing, rule: "3ème personne du singulier (he, she, it) ➔ le verbe 'to be' devient 'is'." });
}
for (let i = 0; i < 75; i++) {
    let sub = subjectsOtherPersons[i % subjectsOtherPersons.length]; let state = baseStates[i % baseStates.length];
    let ans = sub === "I" ? state.answerI : state.answerPlur;
    questionsData.affirmative.push({ text: `${sub} ... (be) ${sub === "I" ? state.textSing : state.textPlur}.`, answer: ans, rule: sub === "I" ? "Avec le pronom 'I', le verbe 'to be' devient 'am'." : "Avec les pronoms pluriels/You (you, we, they), le verbe 'to be' devient 'are'." });
}

// 2. NÉGATIF (150 Qs)
for (let i = 0; i < 75; i++) {
    let sub = subjectsSingular3rd[i % subjectsSingular3rd.length]; let state = baseStates[i % baseStates.length];
    questionsData.negative.push({ text: `${sub} ... (not / be) ${state.textSing}.`, answer: state.negSing, rule: "Forme négative (3ème pers. singulier) ➔ 'is not' se contracte en 'isn't'." });
}
for (let i = 0; i < 75; i++) {
    let sub = subjectsOtherPersons[i % subjectsOtherPersons.length]; let state = baseStates[i % baseStates.length];
    let ans = sub === "I" ? state.negI : state.negPlur;
    questionsData.negative.push({ text: `${sub} ... (not / be) ${sub === "I" ? state.textSing : state.textPlur}.`, answer: ans, rule: sub === "I" ? "Forme négative avec 'I' ➔ utilisez 'am not' (pas de contraction amn't)." : "Forme négative plurielle ➔ 'are not' se contracte en 'aren't'." });
}

// 3. INTERROGATIF (150 Qs)
for (let i = 0; i < 75; i++) {
    let sub = subjectsSingular3rd[i % subjectsSingular3rd.length]; let state = baseStates[i % baseStates.length];
    questionsData.interrogative.push({ text: `... ${sub.toLowerCase()} (be) ${state.textSing}?`, answer: `Is ${sub.toLowerCase()}`, rule: "Forme interrogative (3ème pers. singulier) ➔ l'auxiliaire précède le sujet : Is + sujet ?" });
}
for (let i = 0; i < 75; i++) {
    let sub = subjectsOtherPersons[i % subjectsOtherPersons.length]; let state = baseStates[i % baseStates.length];
    let aux = sub === "I" ? "Am" : "Are"; let subText = sub === "I" ? "I" : sub.toLowerCase();
    questionsData.interrogative.push({ text: `... ${subText} (be) ${sub === "I" ? state.textSing : state.textPlur}?`, answer: `${aux} ${subText}`, rule: "Forme interrogative ➔ placez l'auxiliaire 'Am' ou 'Are' devant le pronom sujet." });
}

// 4. RÉPONSES BRÈVES (150 Qs)
const proSing = ["he", "she", "it"]; const proPlur = ["they", "we", "you"];
for (let i = 0; i < 40; i++) {
    let p = proSing[i % proSing.length]; let state = baseStates[i % baseStates.length];
    questionsData.short.push({ text: `Is ${p} ${state.textSing}? Yes, ${p} ...`, answer: "is", rule: "Réponse brève affirmative ➔ utilisez toujours la forme pleine : 'Yes, he/she/it is'." });
}
for (let i = 0; i < 40; i++) {
    let p = proPlur[i % proPlur.length]; let state = baseStates[i % baseStates.length];
    questionsData.short.push({ text: `Are ${p} ${state.textPlur}? No, ${p} ...`, answer: "aren't", rule: "Réponse brève négative ➔ utilisez la forme contractée : 'No, they/we/you aren't'." });
}
for (let i = 0; i < 35; i++) {
    let state = baseStates[i % baseStates.length];
    questionsData.short.push({ text: `Are you ${state.textSing}? Yes, I ...`, answer: "am", rule: "Si on vous pose la question avec 'Are you...', vous répondez à la 1ère personne : 'Yes, I am'." });
    questionsData.short.push({ text: `Are you ${state.textSing}? No, I ...`, answer: "am not", rule: "Réponse brève négative à la 1ère personne : 'No, I am not'." });
}