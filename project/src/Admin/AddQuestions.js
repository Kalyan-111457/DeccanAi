import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './css/AddQuestions1.css';

const AddQuestions = () => {
    const { examId } = useParams();
    const token = localStorage.getItem("token");

    const [question, setQuestion] = useState({
        questionText: "",
        questionType: "MCQ",
        marks: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctOption: ""
    });

    const [questionsList, setQuestionsList] = useState([]);

    // Load existing questions
    const fetchQuestions = async () => {
        const res = await fetch(`http://localhost:5134/api/Question/ByExam/${examId}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (res.ok) {
            setQuestionsList(await res.json());
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, []);

    const handleChange = (e) => {
        setQuestion({ ...question, [e.target.name]: e.target.value });
    };

    const handleAddQuestion = async (e) => {
        e.preventDefault();

        const payload = {
            ExamId: Number(examId),
            QuestionText: question.questionText,
            QuestionType: question.questionType,
            Marks: Number(question.marks),
            OptionA: question.questionType === "MCQ" ? question.optionA : null,
            OptionB: question.questionType === "MCQ" ? question.optionB : null,
            OptionC: question.questionType === "MCQ" ? question.optionC : null,
            OptionD: question.questionType === "MCQ" ? question.optionD : null,
            CorrectOption: question.questionType === "MCQ" ? question.correctOption : null
        };
        const res = await fetch("http://localhost:5134/api/Question/Add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const errorText = await res.text();

            alert("Failed to add question: " + errorText);
            return;
        }


        alert("Question Added Successfully");

        setQuestion({
            questionText: "",
            questionType: "MCQ",
            marks: "",
            optionA: "",
            optionB: "",
            optionC: "",
            optionD: "",
            correctOption: ""
        });

        fetchQuestions();
    };

    return (
        <div className="q-wrapper">
            <h2>Add Questions for Exam ID: {examId}</h2>

            <form  className="q-form" onSubmit={handleAddQuestion}>
                <textarea
                    name="questionText"
                    placeholder="Enter Question"
                    value={question.questionText}
                    onChange={handleChange}
                    required
                ></textarea>

                <select
                    name="questionType"
                    value={question.questionType}
                    onChange={handleChange}
                >
                    <option value="MCQ">MCQ</option>
                    <option value="Descriptive">Descriptive</option>
                </select>

                <input
                    type="number"
                    name="marks"
                    placeholder="Marks"
                    value={question.marks}
                    onChange={handleChange}
                    required
                />

                {question.questionType === "MCQ" && (
                    <>
                        <input
                            name="optionA"
                            placeholder="Option A"
                            value={question.optionA}
                            onChange={handleChange}
                        />
                        <input
                            name="optionB"
                            placeholder="Option B"
                            value={question.optionB}
                            onChange={handleChange}
                        />
                        <input
                            name="optionC"
                            placeholder="Option C"
                            value={question.optionC}
                            onChange={handleChange}
                        />
                        <input
                            name="optionD"
                            placeholder="Option D"
                            value={question.optionD}
                            onChange={handleChange}
                        />

                        <select
                            name="correctOption"
                            value={question.correctOption}
                            onChange={handleChange}
                        >
                            <option value="">Select Correct Option</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            <option value="D">D</option>
                        </select>
                    </>
                )}

                <button type="submit">Add Question</button>
            </form>

            <h3>Existing Questions</h3>

            {questionsList.map((q) => (
                <div
                    key={q.questionId}
                    className="q-card"
                >
                    <p><b>{q.questionText}</b> ({q.questionType})</p>
                    <p>Marks: {q.marks}</p>

                    {q.questionType === "MCQ" && (
                        <>
                            <ul>
                                <li>A: {q.optionA}</li>
                                <li>B: {q.optionB}</li>
                                <li>C: {q.optionC}</li>
                                <li>D: {q.optionD}</li>
                            </ul>
                            <p>Correct Option: {q.correctOption}</p>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default AddQuestions;
