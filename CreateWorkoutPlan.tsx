import React, { useState } from 'react';
import { ArrowLeft, Plus, Save, Trash2, GripVertical, Target, Clock, Dumbbell } from 'lucide-react';
import { Exercise, WorkoutPlan } from '../types';

type Props = {
  onCancel: () => void;
  onSave: (plan: WorkoutPlan) => void;
};

export function CreateWorkoutPlan({ onCancel, onSave }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [duration, setDuration] = useState(60);
  const [exercises, setExercises] = useState<Exercise[]>([]);

  const handleAddExercise = () => {
    setExercises([
      ...exercises,
      { id: Date.now().toString(), name: '', sets: 3, reps: '10', rest: '60s', notes: '' }
    ]);
  };

  const handleRemoveExercise = (id: string) => {
    setExercises(exercises.filter(e => e.id !== id));
  };

  const handleExerciseChange = (id: string, field: keyof Exercise, value: string | number) => {
    setExercises(exercises.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const handleSave = () => {
    if (!name.trim()) return;
    
    const newPlan: WorkoutPlan = {
      id: Date.now().toString(),
      name,
      description,
      goal,
      level,
      durationMinutes: duration,
      exercisesCount: exercises.length,
      exercises
    };
    onSave(newPlan);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onCancel}
            className="p-2.5 hover:bg-zinc-200 bg-zinc-100 text-zinc-600 rounded-xl transition-colors shrink-0"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Kreator Planu</h1>
            <p className="text-sm sm:text-base text-zinc-500 mt-1">Stwórz nowy, spersonalizowany plan treningowy</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          disabled={!name.trim()}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-emerald-500/20 w-full sm:w-auto"
        >
          <Save size={20} />
          Zapisz Plan
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Plan Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 space-y-5">
            <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
              <Target size={20} className="text-emerald-500" />
              Informacje ogólne
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nazwa planu *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="np. FBW dla początkujących"
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Cel treningowy</label>
                <input
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="np. Budowa masy mięśniowej"
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Poziom zaawansowania</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none"
                >
                  <option value="beginner">Początkujący</option>
                  <option value="intermediate">Średniozaawansowany</option>
                  <option value="advanced">Zaawansowany</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5 flex items-center gap-1.5">
                  <Clock size={16} className="text-zinc-400" />
                  Szacowany czas (min)
                </label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Opis i wskazówki</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Dodatkowe informacje dla klienta..."
                  rows={4}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Exercises */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                <Dumbbell size={20} className="text-emerald-500" />
                Lista ćwiczeń ({exercises.length})
              </h2>
              <button 
                onClick={handleAddExercise}
                className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Plus size={16} />
                Dodaj ćwiczenie
              </button>
            </div>

            <div className="space-y-4">
              {exercises.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-zinc-200 rounded-xl bg-zinc-50">
                  <Dumbbell size={32} className="mx-auto text-zinc-300 mb-3" />
                  <p className="text-zinc-500 font-medium">Brak ćwiczeń w planie</p>
                  <p className="text-sm text-zinc-400 mt-1">Kliknij "Dodaj ćwiczenie", aby rozpocząć układanie planu.</p>
                </div>
              ) : (
                exercises.map((exercise, index) => (
                  <div key={exercise.id} className="group relative bg-white border border-zinc-200 rounded-xl p-4 shadow-sm hover:border-emerald-200 transition-colors">
                    <div className="absolute left-0 top-0 bottom-0 w-8 flex items-center justify-center cursor-grab text-zinc-300 hover:text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      <GripVertical size={16} />
                    </div>
                    
                    <div className="pl-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <input
                            type="text"
                            value={exercise.name}
                            onChange={(e) => handleExerciseChange(exercise.id, 'name', e.target.value)}
                            placeholder="Nazwa ćwiczenia (np. Przysiad ze sztangą)"
                            className="w-full text-lg font-bold text-zinc-900 placeholder:text-zinc-300 bg-transparent border-none p-0 focus:ring-0"
                          />
                        </div>
                        <button 
                          onClick={() => handleRemoveExercise(exercise.id)}
                          className="text-zinc-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Serie</label>
                          <input
                            type="number"
                            value={exercise.sets}
                            onChange={(e) => handleExerciseChange(exercise.id, 'sets', parseInt(e.target.value) || 0)}
                            className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Powtórzenia</label>
                          <input
                            type="text"
                            value={exercise.reps}
                            onChange={(e) => handleExerciseChange(exercise.id, 'reps', e.target.value)}
                            placeholder="np. 8-12"
                            className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Przerwa</label>
                          <input
                            type="text"
                            value={exercise.rest}
                            onChange={(e) => handleExerciseChange(exercise.id, 'rest', e.target.value)}
                            placeholder="np. 90s"
                            className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm font-medium"
                          />
                        </div>
                        <div className="col-span-2 md:col-span-4">
                          <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Uwagi (opcjonalnie)</label>
                          <input
                            type="text"
                            value={exercise.notes}
                            onChange={(e) => handleExerciseChange(exercise.id, 'notes', e.target.value)}
                            placeholder="np. Skup się na fazie ekscentrycznej"
                            className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
