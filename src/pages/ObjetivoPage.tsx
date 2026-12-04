import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useStore';
import { setObjective, clearObjective } from '../store/slices/objectiveSlice';
import { Button } from '../components/ui';
import type { Objective } from '../types';
import styles from './ObjetivoPage.module.css';

const EXAMS = ['ENARE', 'ENEM', 'CNU', 'ENAMED', 'Revalida', 'FUVEST', 'COMVEST', 'VUNESP',
  'Residências Médicas', 'Residências Multiprofissionais', 'Concursos Bancários',
  'PF', 'PRF', 'Polícia Civil', 'Polícia Militar', 'Polícia Penal',
  'Receita Federal', 'SEFAZ', 'TCU', 'TCE', 'Tribunais', 'Conselhos Profissionais', 'Outro'];

export function ObjetivoPage() {
  const dispatch = useAppDispatch();
  const current = useAppSelector((s) => s.objective.current);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState<Omit<Objective, 'id' | 'disciplines'>>({
    exam: current?.exam ?? '',
    area: current?.area ?? '',
    role: current?.role ?? '',
    institution: current?.institution ?? '',
    program: current?.program ?? '',
    targetYear: current?.targetYear ?? new Date().getFullYear() + 1,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function handleSave() {
    if (!form.exam || !form.area) return alert('Preencha o exame e a área.');
    dispatch(setObjective({ ...form, id: Date.now().toString(), disciplines: [] }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Objetivo</h1>
        <p className={styles.sub}>Defina seu objetivo para personalizar toda a plataforma</p>
      </div>

      {current && (
        <div className={styles.currentCard}>
          <div className={styles.currentLabel}>Objetivo atual</div>
          <div className={styles.currentExam}>{current.exam}</div>
          <div className={styles.currentDetails}>
            {current.area && <span>{current.area}</span>}
            {current.institution && <span>· {current.institution}</span>}
            {current.program && <span>· {current.program}</span>}
            <span>· Meta: {current.targetYear}</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => dispatch(clearObjective())} style={{ marginTop: 12 }}>
            Remover objetivo
          </Button>
        </div>
      )}

      <div className={styles.formCard}>
        <h3 className={styles.cardTitle}>
          {current ? 'Atualizar objetivo' : 'Definir objetivo'}
        </h3>

        <div className={styles.grid}>
          <div className={styles.group}>
            <label className={styles.label}>Exame / Concurso *</label>
            <select className={styles.select} value={form.exam} onChange={(e) => set('exam', e.target.value)}>
              <option value="">Selecione...</option>
              {EXAMS.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Área / Profissão *</label>
            <input className={styles.input} placeholder="Ex.: Enfermagem, Direito, TI" value={form.area} onChange={(e) => set('area', e.target.value)} />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Cargo</label>
            <input className={styles.input} placeholder="Ex.: Técnico de Enfermagem" value={form.role} onChange={(e) => set('role', e.target.value)} />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Instituição</label>
            <input className={styles.input} placeholder="Ex.: HU-UFMA, Banco do Brasil" value={form.institution} onChange={(e) => set('institution', e.target.value)} />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Programa / Especialidade</label>
            <input className={styles.input} placeholder="Ex.: Clínica Médica e Cirúrgica" value={form.program} onChange={(e) => set('program', e.target.value)} />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Ano alvo</label>
            <input className={styles.input} type="number" min={2024} max={2035} value={form.targetYear} onChange={(e) => set('targetYear', Number(e.target.value))} />
          </div>
        </div>

        <div className={styles.actions}>
          <Button onClick={handleSave}>{saved ? '✅ Salvo!' : 'Salvar Objetivo'}</Button>
        </div>
      </div>

      <div className={styles.infoCard}>
        <h4 className={styles.infoTitle}>Como o objetivo é usado</h4>
        <ul className={styles.infoList}>
          <li>Orienta as questões geradas nos simulados</li>
          <li>Personaliza as recomendações de revisão</li>
          <li>Aparece no Dashboard como referência central</li>
          <li>Será usado para metas e plano de estudos (em breve)</li>
        </ul>
      </div>
    </div>
  );
}
