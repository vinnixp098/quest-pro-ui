import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useStore';
import { SimulationForm } from '../features/simulation/SimulationForm';
import { Button } from '../components/ui';
import styles from './SimuladosPage.module.css';

export function SimuladosPage() {
  const navigate = useNavigate();
  const { status } = useAppSelector((s) => s.simulation);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Simulados</h1>
          <p className={styles.sub}>Gere questões personalizadas com IA</p>
        </div>
        {status === 'active' && (
          <Button onClick={() => navigate('/simulados/atual')}>
            Continuar Simulado →
          </Button>
        )}
      </div>

      <div className={styles.layout}>
        <div className={styles.formCard}>
          <h3 className={styles.cardTitle}>Configurar Simulado</h3>
          <SimulationForm />
        </div>

        <div className={styles.infoCard}>
          <h3 className={styles.cardTitle}>Como funciona</h3>
          <div className={styles.steps}>
            <div className={styles.step}>
              <span className={styles.stepNum}>1</span>
              <div>
                <strong>Configure</strong>
                <p>Defina o tema, banca e quantidade de questões.</p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>2</span>
              <div>
                <strong>Gere com IA</strong>
                <p>O Gemini cria questões no estilo da banca escolhida.</p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>3</span>
              <div>
                <strong>Responda</strong>
                <p>Resolva as questões e ganhe XP a cada resposta.</p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>4</span>
              <div>
                <strong>Revise</strong>
                <p>Questões erradas entram automaticamente na revisão inteligente.</p>
              </div>
            </div>
          </div>

          <div className={styles.xpInfo}>
            <h4 className={styles.xpTitle}>Sistema de XP</h4>
            <div className={styles.xpRow}><span>Responder questão</span><span className={styles.xpVal}>+10 XP</span></div>
            <div className={styles.xpRow}><span>Acertar</span><span className={styles.xpVal}>+10 XP</span></div>
            <div className={styles.xpRow}><span>Acertar difícil</span><span className={styles.xpVal}>+20 XP</span></div>
            <div className={styles.xpRow}><span>Finalizar simulado</span><span className={styles.xpVal}>+50 XP</span></div>
            <div className={styles.xpRow}><span>Combo x2 (3 acertos)</span><span className={styles.xpVal}>×2</span></div>
            <div className={styles.xpRow}><span>Combo x3 (5 acertos)</span><span className={styles.xpVal}>×3</span></div>
            <div className={styles.xpRow}><span>Combo x5 (10 acertos)</span><span className={styles.xpVal}>×5</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
