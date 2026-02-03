import React, { useState } from 'react';
import { AlertTriangle, Lightbulb, Check, X, Clipboard, Save, ArrowRight } from 'lucide-react';

const SlideContent = ({ data }) => {
  // State for interactive elements
  const [quizAnswers, setQuizAnswers] = useState({});
  const [simResults, setSimResults] = useState({});
  const [selectedErrors, setSelectedErrors] = useState([]);
  const [formData, setFormData] = useState({ task: '', status: 'Passed', notes: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [finalScore, setFinalScore] = useState(null);

  // --- RENDERERS FOR DIFFERENT SLIDE TYPES ---

  // 1. OVERVIEW PAGE (Fixes missing Objectives/Competencies)
  if (data.type === 'overview') {
    return (
      <div className="space-y-6 animate-fadeIn">
        <h2 className="text-3xl font-bold text-brand-yellow border-b-4 border-brand-blue inline-block pb-2">
          {data.title}
        </h2>
        <p className="text-lg text-slate-300 leading-relaxed">{data.content.intro}</p>
        
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* Learning Objectives Box */}
          <div className="bg-blue-950/40 p-6 rounded-xl border border-blue-800">
            <h3 className="font-bold text-blue-300 mb-4 flex items-center gap-2">
              <Lightbulb size={20} /> Learning Objectives
            </h3>
            {/* Logic to render the Objectives List */}
            <ul className="space-y-3">
              {data.content.objectives && data.content.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-300">
                  <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full mt-1 shrink-0">
                    {idx + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Competencies Box */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
            <h3 className="font-bold text-slate-100 mb-4 flex items-center gap-2">
              <Check size={20} className="text-green-500"/> Competencies (CSS NC II)
            </h3>
            {/* Logic to render the Competencies List */}
            <ul className="space-y-2 text-sm text-slate-400">
              {data.content.competencies && data.content.competencies.map((comp, idx) => (
                <li key={idx} className="border-b border-slate-700 last:border-0 pb-2 flex gap-2">
                  <ArrowRight size={14} className="mt-1 text-slate-600" />
                  {comp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // 2. COMPARISON PAGE (Fixes missing QC vs QA Cards)
  if (data.type === 'comparison') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow">{data.title}</h2>
        <p className="text-slate-300 italic border-l-4 border-brand-blue pl-4">
          {data.content.intro}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {data.content.cards && data.content.cards.map((card, idx) => (
            <div key={idx} className={`p-6 rounded-xl border-t-4 shadow-sm bg-slate-800 ${idx === 0 ? 'border-orange-500' : 'border-emerald-500'}`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-slate-100">{card.term}</h3>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 border border-slate-600 px-2 py-1 rounded">{card.focus}</span>
              </div>
              <p className="text-slate-300 mb-4 min-h-[3rem]">{card.definition}</p>
              
              <div className="bg-slate-700/50 p-3 rounded-lg text-sm mb-3 border border-slate-700">
                <span className="font-semibold text-slate-200 block mb-1">Kitchen Analogy:</span>
                <span className="text-slate-400 italic">"{card.analogy}"</span>
              </div>

              <div className="bg-slate-950/80 text-slate-200 p-3 rounded-lg text-sm border-l-4 border-brand-blue">
                <span className="font-semibold text-blue-300 block mb-1">CSS Lab Example:</span>
                {card.cssExample}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. STANDARD PAGE (Fixes missing Sections and KeyPoints)
  // 3. STANDARD PAGE (Updated to show Document Examples)
  if (data.type === 'standard') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow flex items-center gap-3">
          {data.title}
        </h2>
        {data.content.description && (
          <p className="text-lg text-slate-300">{data.content.description}</p>
        )}

        <div className="space-y-6">
          {data.content.sections && data.content.sections.map((section, idx) => (
            <div key={idx} className="bg-slate-800 p-5 rounded-lg border border-slate-700 hover:border-slate-500 transition-colors">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* LEFT SIDE: Text Info */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-brand-yellow mb-2">{section.title}</h3>
                  <p className="text-slate-300 mb-3">{section.details}</p>
                  
                  {section.keyPoints && (
                    <ul className="list-disc list-inside bg-slate-900/50 p-4 rounded text-sm text-slate-300 space-y-2 border border-slate-700/50">
                      {section.keyPoints.map((kp, kpidx) => (
                        <li key={kpidx} className="pl-2 marker:text-brand-blue">{kp}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* RIGHT SIDE: The Document Visualizer */}
                {section.exampleDoc && (
                  <div className="flex-1 min-w-[300px]">
                    <div className="bg-white text-slate-800 p-4 rounded shadow-lg rotate-1 transform transition-transform hover:rotate-0 font-mono text-xs border-t-8 border-slate-300">
                      
                      {/* RENDER JOB ORDER */}
                      {section.exampleDoc.type === 'job_order' && (
                        <>
                          <div className="border-b-2 border-slate-800 pb-2 mb-2 flex justify-between font-bold">
                            <span>JOB ORDER FORM</span>
                            <span>{section.exampleDoc.data.no}</span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between"><span className="text-slate-500">Date:</span> <span>{section.exampleDoc.data.date}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Customer:</span> <span className="font-bold">{section.exampleDoc.data.customer}</span></div>
                            <div className="bg-slate-100 p-2 my-2 rounded">
                              <span className="block text-slate-500 text-[10px] uppercase">Unit / Model</span>
                              <span className="font-bold">{section.exampleDoc.data.unit}</span>
                            </div>
                            <div className="bg-red-50 p-2 my-2 rounded border border-red-100">
                              <span className="block text-red-400 text-[10px] uppercase">Client Complaint</span>
                              <span className="font-bold text-red-800">{section.exampleDoc.data.complaint}</span>
                            </div>
                            <div className="mt-4 pt-4 border-t border-dashed border-slate-400 text-center text-slate-400 italic">
                              Technician Signature ({section.exampleDoc.data.technician})
                            </div>
                          </div>
                        </>
                      )}

                      {/* RENDER CHECKLIST */}
                      {section.exampleDoc.type === 'checklist' && (
                        <>
                          <div className="border-b-2 border-slate-800 pb-2 mb-2 font-bold text-center bg-slate-100 py-1">
                            QUALITY CHECKLIST
                          </div>
                          <div className="space-y-2">
                            {section.exampleDoc.items.map((item, i) => (
                              <div key={i} className="flex justify-between items-center border-b border-slate-100 pb-1 last:border-0">
                                <span>{item.label}</span>
                                <span className="font-bold font-sans text-[10px] border border-slate-800 px-1 rounded">
                                  {item.status === 'OK' ? '✔ PASS' : 'NONE'}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 flex justify-end">
                            <div className="w-16 h-16 border-2 border-red-600 rounded-full flex items-center justify-center text-red-600 font-bold -rotate-12 opacity-50 text-sm">
                              QC PASSED
                            </div>
                          </div>
                        </>
                      )}

                      {/* RENDER DEFECT REPORT */}
                      {section.exampleDoc.type === 'report' && (
                        <>
                          <div className="flex justify-between items-center bg-slate-900 text-white p-2 mb-3 rounded-t">
                            <span className="font-bold">DEFECT REPORT</span>
                            <span className="text-[10px] bg-red-600 px-1 rounded">CRITICAL</span>
                          </div>
                          <div className="space-y-3">
                             <div>
                               <span className="block text-[10px] text-slate-500 uppercase">Item Name</span>
                               <span className="font-bold">{section.exampleDoc.data.item}</span>
                             </div>
                             <div>
                               <span className="block text-[10px] text-slate-500 uppercase">Serial No.</span>
                               <span className="font-mono bg-slate-100 px-1">{section.exampleDoc.data.serial}</span>
                             </div>
                             <div>
                               <span className="block text-[10px] text-slate-500 uppercase">Observed Error</span>
                               <div className="text-red-600 border-l-2 border-red-500 pl-2">
                                 "{section.exampleDoc.data.issue}"
                               </div>
                             </div>
                             <div className="bg-slate-100 p-2 text-center font-bold border border-slate-300">
                               ACTION: {section.exampleDoc.data.action}
                             </div>
                          </div>
                        </>
                      )}

                    </div>
                  </div>
                )}
              </div>

              {/* Keep existing keyPoints/example logic as fallback if no doc exists */}
              {!section.exampleDoc && section.keyPoints && (
                <ul className="list-disc list-inside bg-slate-900/50 p-4 rounded text-sm text-slate-300 space-y-2 border border-slate-700/50 mt-4">
                  {section.keyPoints.map((kp, kpidx) => (
                    <li key={kpidx} className="pl-2 marker:text-brand-blue">{kp}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. ACTIVITY 1: ID THE DOC
  if (data.type === 'quiz_interactive') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow">{data.title}</h2>
        <p className="text-slate-300">{data.content.instruction}</p>
        
        <div className="grid gap-6">
          {data.content.questions.map((q) => (
            <div key={q.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-4">{q.question}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((opt, idx) => {
                  const isSelected = quizAnswers[q.id] === idx;
                  const isCorrect = idx === q.correct;
                  let btnClass = "p-3 rounded text-left transition-colors border ";
                  
                  if (isSelected) {
                    btnClass += isCorrect 
                      ? "bg-green-900/50 border-green-500 text-green-200" 
                      : "bg-red-900/50 border-red-500 text-red-200";
                  } else {
                    btnClass += "bg-slate-700 border-slate-600 hover:bg-slate-600 text-slate-300";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: idx })}
                      className={btnClass}
                      disabled={quizAnswers[q.id] !== undefined}
                    >
                      {opt}
                      {isSelected && (isCorrect ? <Check size={16} className="inline ml-2" /> : <X size={16} className="inline ml-2" />)}
                    </button>
                  );
                })}
              </div>
              {quizAnswers[q.id] !== undefined && (
                <p className={`mt-3 text-sm font-bold ${quizAnswers[q.id] === q.correct ? 'text-green-400' : 'text-red-400'}`}>
                  {quizAnswers[q.id] === q.correct ? "Correct!" : "Incorrect."}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. ACTIVITY 2: SIMULATION
  if (data.type === 'simulation') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow">{data.title}</h2>
        <p className="text-slate-300">{data.content.instruction}</p>

        <div className="space-y-4">
          {data.content.scenarios.map((scene) => {
            const result = simResults[scene.id]; 
            return (
              <div key={scene.id} className="bg-slate-800 p-5 rounded-lg border border-slate-700">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-white">{scene.task}</h3>
                  {result && (
                     <span className={`px-2 py-1 rounded text-xs font-bold ${result === 'pass' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                       {result === 'pass' || result === 'fail' ? 'DONE' : 'ERROR'}
                     </span>
                  )}
                </div>
                <p className="text-slate-400 mb-4 italic">Observation: "{scene.observation}"</p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setSimResults({...simResults, [scene.id]: scene.isPass ? 'pass' : 'wrong_fail'})}
                    className={`flex-1 py-2 rounded font-bold flex justify-center items-center gap-2 ${result === 'pass' ? 'bg-green-600 text-white' : 'bg-slate-700 text-green-400 hover:bg-slate-600'}`}
                  >
                    <Check size={18}/> PASSED
                  </button>
                  <button 
                    onClick={() => setSimResults({...simResults, [scene.id]: !scene.isPass ? 'fail' : 'wrong_pass'})}
                    className={`flex-1 py-2 rounded font-bold flex justify-center items-center gap-2 ${result === 'fail' ? 'bg-red-600 text-white' : 'bg-slate-700 text-red-400 hover:bg-slate-600'}`}
                  >
                    <X size={18}/> FAILED
                  </button>
                </div>
                {result === 'wrong_fail' && <p className="mt-3 text-red-400 text-sm">Incorrect. This meets standards.</p>}
                {result === 'wrong_pass' && <p className="mt-3 text-red-400 text-sm">Incorrect. This has a defect!</p>}
                {result === 'fail' && <p className="mt-3 text-green-400 text-sm">Correct! Reason: {scene.reason}</p>}
                {result === 'pass' && <p className="mt-3 text-green-400 text-sm">Correct! Work is good.</p>}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 6. ACTIVITY 3: ERROR SPOTTING
  if (data.type === 'error_spotting') {
    const toggleError = (id) => {
      if (selectedErrors.includes(id)) {
        setSelectedErrors(selectedErrors.filter(e => e !== id));
      } else {
        setSelectedErrors([...selectedErrors, id]);
      }
    };
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow">{data.title}</h2>
        <div className="bg-white text-slate-900 p-6 rounded-xl shadow-xl max-w-2xl mx-auto font-mono text-sm">
          <div className="border-b-2 border-slate-900 pb-4 mb-4 flex justify-between">
            <h3 className="font-bold text-xl">INSPECTION REPORT</h3>
            <span>ID: #992-QA</span>
          </div>
          <div className="space-y-2">
            {data.content.reportItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => toggleError(item.id)}
                className={`flex justify-between p-3 cursor-pointer border rounded transition-colors ${
                  selectedErrors.includes(item.id) 
                    ? (item.isError ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500')
                    : 'bg-slate-50 border-slate-200 hover:bg-blue-50'
                }`}
              >
                <span>{item.text}</span>
                <span className="font-bold">{item.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t-2 border-slate-900 text-center text-slate-500">
            *Click on the rows containing ERRORS*
          </div>
        </div>
      </div>
    );
  }

  // 7. ACTIVITY 4: FORM SIMULATION
  if (data.type === 'form_simulation') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow">{data.title}</h2>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 max-w-lg mx-auto">
          <div className="mb-4 p-4 bg-blue-900/30 rounded border border-blue-800 text-blue-200 text-sm">
            <strong>{data.content.scenario}</strong>
          </div>
          {!formSubmitted ? (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
              <div>
                <label className="block text-slate-400 text-sm mb-1">Task Name</label>
                <input required type="text" className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white" placeholder="e.g., RAM Installation" onChange={(e) => setFormData({...formData, task: e.target.value})} />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">Status</label>
                <select className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white" onChange={(e) => setFormData({...formData, status: e.target.value})}>
                  <option value="Passed">Passed</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">Notes</label>
                <textarea required className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white h-24" onChange={(e) => setFormData({...formData, notes: e.target.value})}></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 rounded flex items-center justify-center gap-2"><Save size={18} /> Submit</button>
            </form>
          ) : (
            <div className="text-center py-8">
               <h3 className="text-xl font-bold text-green-400 mb-2">Saved!</h3>
               <button onClick={() => setFormSubmitted(false)} className="text-brand-blue underline text-sm">New Entry</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 8. FINAL QUIZ
 // 8. FINAL QUIZ (Updated to show Reasons)
  if (data.type === 'final_quiz') {
    const calculateScore = () => {
      let score = 0;
      data.content.questions.forEach((q, idx) => {
        if (quizAnswers[idx] === q.ans) score++;
      });
      setFinalScore(score);
    };

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-brand-yellow">{data.title}</h2>
        
        {finalScore === null ? (
          // VIEW 1: TAKING THE QUIZ
          <div className="space-y-8 animate-fadeIn">
            {data.content.questions.map((q, idx) => (
              <div key={idx} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <p className="font-semibold text-white mb-3 flex gap-2">
                  <span className="text-brand-blue">{idx + 1}.</span> {q.q}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => (
                    <label key={optIdx} className={`flex items-center gap-3 p-3 rounded cursor-pointer transition-colors ${quizAnswers[idx] === optIdx ? 'bg-blue-900/40 border border-brand-blue' : 'hover:bg-slate-700 border border-transparent'}`}>
                      <input 
                        type="radio" 
                        name={`q-${idx}`} 
                        className="w-4 h-4 text-brand-blue accent-brand-blue"
                        checked={quizAnswers[idx] === optIdx}
                        onChange={() => setQuizAnswers({...quizAnswers, [idx]: optIdx})}
                      />
                      <span className="text-slate-300">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <button 
              onClick={calculateScore}
              disabled={Object.keys(quizAnswers).length < data.content.questions.length}
              className={`w-full font-bold py-4 rounded-xl text-lg transition-colors ${Object.keys(quizAnswers).length < data.content.questions.length ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-brand-yellow text-slate-900 hover:bg-yellow-400'}`}
            >
              Submit Final Answers
            </button>
          </div>
        ) : (
          // VIEW 2: RESULTS & REVIEW
          <div className="animate-fadeIn pb-10">
            <div className="text-center py-8 bg-slate-800 rounded-2xl border border-slate-700 mb-8">
              <h3 className="text-slate-400 uppercase tracking-widest text-sm font-bold mb-2">Assessment Result</h3>
              <div className="text-6xl font-bold text-white mb-4">{finalScore} / {data.content.questions.length}</div>
              <div className="text-xl font-bold mb-6">
                {finalScore >= 8 && <span className="text-green-400">Excellent! You are a Quality Expert.</span>}
                {finalScore >= 5 && finalScore < 8 && <span className="text-yellow-400">Satisfactory. Review the manuals again.</span>}
                {finalScore < 5 && <span className="text-red-400">Needs Improvement. Please retake the lesson.</span>}
              </div>
              <button 
                onClick={() => { setFinalScore(null); setQuizAnswers({}); }}
                className="px-6 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 border border-slate-600"
              >
                Retake Quiz
              </button>
            </div>

            <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">Review Answers</h3>
            
            <div className="space-y-6">
              {data.content.questions.map((q, idx) => {
                const isCorrect = quizAnswers[idx] === q.ans;
                const userSelected = quizAnswers[idx];

                return (
                  <div key={idx} className={`p-5 rounded-lg border ${isCorrect ? 'bg-slate-800 border-slate-700' : 'bg-red-900/10 border-red-900/30'}`}>
                    <p className="font-semibold text-white mb-2 flex gap-2">
                      <span>{idx + 1}.</span> {q.q}
                    </p>
                    
                    <div className="text-sm mb-3">
                      <div className={`flex items-center gap-2 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                        {isCorrect ? <Check size={16}/> : <X size={16}/>}
                        <span className="font-bold">Your Answer:</span> {q.options[userSelected]}
                      </div>
                      {!isCorrect && (
                        <div className="flex items-center gap-2 text-green-400 mt-1">
                          <Check size={16}/>
                          <span className="font-bold">Correct Answer:</span> {q.options[q.ans]}
                        </div>
                      )}
                    </div>

                    {/* ONLY SHOW REASON IF WRONG (OR ALWAYS IF YOU PREFER) */}
                    {!isCorrect && (
                      <div className="bg-slate-900/50 p-3 rounded text-sm text-slate-300 border-l-4 border-brand-yellow">
                        <span className="font-bold text-brand-yellow block text-xs uppercase mb-1">Explanation</span>
                        {q.reason}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }
  return <div>Slide type not found</div>;
};

export default SlideContent;