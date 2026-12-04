import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useStore';
import { startSimulation, clearSimulation } from '../../store/slices/simulationSlice';
import { Button } from '../../components/ui';
import type { SimulationConfig } from '../../types';
import styles from './SimulationForm.module.css';

const defaultConfig: SimulationConfig = {
  theme: '',
  examBoard: 'CESPE',
  quantity: 10,
  instructions: '',
  apiKey: '',
};

export function SimulationForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAppSelector((s) => s.simulation);
  const [config, setConfig] = useState<SimulationConfig>(() => {
    const saved = localStorage.getItem('questpro:config');
    return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
  });

  function set<K extends keyof SimulationConfig>(key: K, value: SimulationConfig[K]) {
    setConfig((prev) => {
      const next = { ...prev, [key]: value };
      localStorage.setItem('questpro:config', JSON.stringify({ ...next, apiKey: '' }));
      return next;
    });
  }

  async function handleGenerate() {
    if (!config.theme.trim()) return alert('Digite um tema!');
    if (!config.apiKey.trim()) return alert('Informe a chave API!');
    dispatch(clearSimulation());
    const result = await dispatch(startSimulation(config));
    if (startSimulation.fulfilled.match(result)) {
      navigate('/simulados/atual');
    }
  }

  return (
    <div className={styles.form}>
      <div className={styles.group}>
        <label className={styles.label}>Tema / Cargo</label>
        <input
          className={styles.input}
          placeholder="Ex.: Enfermagem, Direito Constitucional"
          value={config.theme}
          onChange={(e) => set('theme', e.target.value)}
        />
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Banca / Estilo</label>
        <input
          className={styles.input}
          placeholder="Ex.: CESPE, FCC, IBFC"
          value={config.examBoard}
          onChange={(e) => set('examBoard', e.target.value)}
        />
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Chave API Gemini</label>
        <input
          className={styles.input}
          type="password"
          placeholder="AIza..."
          value={config.apiKey}
          onChange={(e) => set('apiKey', e.target.value)}
        />
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Quantidade de questões</label>
        <input
          className={styles.input}
          type="number"
          min={1}
          max={100}
          value={config.quantity}
          onChange={(e) => set('quantity', Number(e.target.value))}
        />
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Instruções extras</label>
        <textarea
          className={styles.textarea}
          placeholder="Ex.: Foque em questões sobre redes, Linux e SQL..."
          value={config.instructions}
          onChange={(e) => set('instructions', e.target.value)}
        />
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.actions}>
        <Button
          style={{ flex: 1 }}
          loading={status === 'loading'}
          onClick={handleGenerate}
        >
          {status === 'loading' ? 'Gerando...' : 'Gerar Simulado'}
        </Button>
        <Button variant="danger" icon onClick={() => dispatch(clearSimulation())} title="Limpar">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </div>

      <div className={styles.status}>
        <span className={`${styles.dot} ${status === 'loading' ? styles.dotLoading : ''}`} />
        <span>
          {status === 'loading' ? 'Gerando simulado...' :
           status === 'active' ? 'Simulado ativo' :
           status === 'corrected' ? 'Simulado corrigido' :
           'Pronto para gerar um novo simulado'}
        </span>
      </div>
    </div>
  );
}
