import { useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./Dashboard.styles";
import { useAuth } from "../context/AuthContext";

const INITIAL_EQUIPAMENTOS = [
  {
    emoji: "🥽",
    nome: "Óculos",
    detalhe: "Speed Pro",
    status: "Pronto para uso",
    statusType: "ok",
  },
  {
    emoji: "🧢",
    nome: "Touca",
    detalhe: "Silicone",
    status: "Pronto para uso",
    statusType: "ok",
  },
  {
    emoji: "🏊",
    nome: "Nadadeiras",
    detalhe: "Treino curto",
    status: "Levar na próxima aula",
    statusType: "info",
  },
  {
    emoji: "▰",
    nome: "Prancha",
    detalhe: "Técnica de pernas",
    status: "Disponível",
    statusType: "ok",
  },
  {
    emoji: "◉",
    nome: "Pull buoy",
    detalhe: "Treino de braços",
    status: "Disponível",
    statusType: "ok",
  },
  {
    emoji: "✋",
    nome: "Palmar",
    detalhe: "Força e técnica",
    status: "Revisar ajuste",
    statusType: "warning",
  },
];

const STATUS_CYCLE = [
  { status: "Pronto para uso", statusType: "ok" },
  { status: "Levar na próxima aula", statusType: "info" },
  { status: "Revisar ajuste", statusType: "warning" },
];

const INITIAL_AULAS = [
  { id: 1, dia: "08 SET", titulo: "Técnica de Crawl", horario: "18:30", foco: "Respiração e braçada", km: 1.6, concluida: true },
  { id: 2, dia: "10 SET", titulo: "Pernada e resistência", horario: "18:30", foco: "Prancha e nadadeiras", km: 1.8, concluida: true },
  { id: 3, dia: "15 SET", titulo: "Viradas", horario: "18:30", foco: "Impulsão e tempo", km: 1.5, concluida: false },
];

const menu = [
  { id: "inicio", label: "Início", icon: "⌂" },
  { id: "aulas", label: "Aulas", icon: "🏊" },
  { id: "progresso", label: "Progresso", icon: "↗" },
  { id: "perfil", label: "Perfil", icon: "●" },
];

function getInitials(name = "Maycon Santos") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "MS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Inicio({ equipamentos, onToggleEquipamento, showOnlyPending, onTogglePending, userName, completedAulasCount, totalKm }) {
  const visibleEquipamentos = showOnlyPending
    ? equipamentos.filter((item) => item.statusType !== "ok")
    : equipamentos;
  const readyCount = equipamentos.filter((item) => item.statusType === "ok").length;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>SWIM TRACKER</Text>
          <Text style={styles.titulo}>Olá, {userName.split(" ")[0]}!</Text>
          <Text style={styles.subtitulo}>Prepare seu treino antes de cair na água.</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(userName)}</Text>
        </View>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View>
            <Text style={styles.heroLabel}>PRÓXIMA AULA</Text>
            <Text style={styles.heroTitle}>Técnica de Crawl</Text>
          </View>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>TER</Text>
          </View>
        </View>
        <Text style={styles.heroTime}>18:30 • Piscina principal</Text>
        <View style={styles.heroDivider} />
        <View style={styles.heroFooter}>
          <Text style={styles.heroFooterText}>🥽 Óculos</Text>
          <Text style={styles.heroFooterText}>🧢 Touca</Text>
          <Text style={styles.heroFooterText}>🏊 Nadadeiras</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Meus equipamentos</Text>
          <Text style={styles.sectionSubtitle}>
            {readyCount}/{equipamentos.length} prontos (toque para alterar status)
          </Text>
        </View>
        <TouchableOpacity activeOpacity={0.7} onPress={onTogglePending}>
          <Text style={styles.sectionAction}>
            {showOnlyPending ? "Ver todos" : "Pendentes"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.equipmentGrid}>
        {visibleEquipamentos.map((item) => (
          <TouchableOpacity
            key={item.nome}
            activeOpacity={0.75}
            style={styles.equipmentCard}
            onPress={() => onToggleEquipamento(item.nome)}
          >
            <View style={styles.equipmentIcon}>
              <Text style={styles.equipmentEmoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.equipmentName}>{item.nome}</Text>
            <Text style={styles.equipmentDetail}>{item.detalhe}</Text>
            <View
              style={[
                styles.statusPill,
                item.statusType === "warning"
                  ? styles.statusWarning
                  : item.statusType === "info"
                    ? styles.statusInfo
                    : styles.statusOk,
              ]}
            >
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Resumo da semana</Text>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{completedAulasCount}</Text>
          <Text style={styles.statLabel}>Aulas</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{totalKm.toFixed(1)} km</Text>
          <Text style={styles.statLabel}>Distância</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>94%</Text>
          <Text style={styles.statLabel}>Presença</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function Aulas({ aulas, onToggleAula }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageEyebrow}>AGENDA</Text>
      <Text style={styles.pageTitle}>Próximas aulas</Text>
      <Text style={styles.pageSubtitle}>Toque em uma aula para marcar ou desmarcar como concluída.</Text>

      {aulas.map((aula) => (
        <TouchableOpacity
          key={aula.id}
          activeOpacity={0.75}
          style={styles.lessonCard}
          onPress={() => onToggleAula(aula.id)}
        >
          <View style={styles.dateBox}>
            <Text style={styles.dateText}>{aula.dia}</Text>
          </View>
          <View style={styles.lessonInfo}>
            <Text style={styles.lessonTitle}>
              {aula.concluida ? "✓ " : ""}{aula.titulo}
            </Text>
            <Text style={styles.lessonMeta}>
              {aula.horario} • {aula.foco} ({aula.km.toFixed(1)} km)
            </Text>
          </View>
          <Text style={styles.lessonArrow}>{aula.concluida ? "✓" : "›"}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.tipCard}>
        <Text style={styles.tipIcon}>💧</Text>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Dica de treino</Text>
          <Text style={styles.tipText}>Separe óculos, touca e garrafa de água antes de sair para a aula.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function Progresso({ completedAulasCount, totalAulasCount, monthKm }) {
  const goalKm = 20;
  const percent = Math.min(100, Math.round((monthKm / goalKm) * 100));

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageEyebrow}>DESEMPENHO</Text>
      <Text style={styles.pageTitle}>Seu progresso</Text>
      <Text style={styles.pageSubtitle}>Acompanhe sua evolução dentro da piscina.</Text>

      <View style={styles.progressHero}>
        <Text style={styles.progressHeroLabel}>DISTÂNCIA NO MÊS</Text>
        <Text style={styles.progressHeroValue}>{monthKm.toFixed(1).replace(".", ",")} km</Text>
        <Text style={styles.progressHeroDelta}>↑ 18% em relação ao mês anterior</Text>
      </View>

      <View style={styles.progressGrid}>
        <View style={styles.progressCard}>
          <Text style={styles.progressCardLabel}>Aulas concluídas</Text>
          <Text style={styles.progressCardValue}>{completedAulasCount}</Text>
          <Text style={styles.progressCardFooter}>de {totalAulasCount} planejadas</Text>
        </View>
        <View style={styles.progressCard}>
          <Text style={styles.progressCardLabel}>Melhor ritmo</Text>
          <Text style={styles.progressCardValue}>1:48</Text>
          <Text style={styles.progressCardFooter}>por 100 metros</Text>
        </View>
      </View>

      <View style={styles.goalCard}>
        <View style={styles.goalRow}>
          <Text style={styles.goalTitle}>Meta mensal</Text>
          <Text style={styles.goalPercent}>{percent}%</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${percent}%` }]} />
        </View>
        <Text style={styles.goalText}>{monthKm.toFixed(1).replace(".", ",")} km de {goalKm} km</Text>
      </View>
    </ScrollView>
  );
}

function Perfil({ userName, userEmail, equipmentsCount, onLogout }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageEyebrow}>CONTA</Text>
      <Text style={styles.pageTitle}>Perfil</Text>

      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>{getInitials(userName)}</Text>
        </View>
        <Text style={styles.profileName}>{userName}</Text>
        <Text style={styles.profileLevel}>{userEmail} · Nível intermediário</Text>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.profileItem}>
          <Text style={styles.profileItemIcon}>🏊</Text>
          <View style={styles.profileItemContent}>
            <Text style={styles.profileItemTitle}>Modalidade principal</Text>
            <Text style={styles.profileItemText}>Natação • Crawl</Text>
          </View>
        </View>
        <View style={styles.profileSeparator} />
        <View style={styles.profileItem}>
          <Text style={styles.profileItemIcon}>🎯</Text>
          <View style={styles.profileItemContent}>
            <Text style={styles.profileItemTitle}>Objetivo</Text>
            <Text style={styles.profileItemText}>Melhorar resistência e técnica</Text>
          </View>
        </View>
        <View style={styles.profileSeparator} />
        <View style={styles.profileItem}>
          <Text style={styles.profileItemIcon}>🎒</Text>
          <View style={styles.profileItemContent}>
            <Text style={styles.profileItemTitle}>Equipamentos</Text>
            <Text style={styles.profileItemText}>{equipmentsCount} itens cadastrados</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onLogout}
        style={{
          marginTop: 18,
          backgroundColor: "#FFFFFF",
          borderWidth: 1,
          borderColor: "#FCA5A5",
          borderRadius: 14,
          paddingVertical: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#DC2626", fontWeight: "800", fontSize: 14 }}>
          SAIR DA CONTA
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export function Dashboard({ navigation }) {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("inicio");
  const [equipamentos, setEquipamentos] = useState(INITIAL_EQUIPAMENTOS);
  const [showOnlyPending, setShowOnlyPending] = useState(false);
  const [aulas, setAulas] = useState(INITIAL_AULAS);

  const userName = currentUser?.name || "Maycon Santos";
  const userEmail = currentUser?.email || "maycon@aluno.senai.br";

  function handleToggleEquipamento(nome) {
    setEquipamentos((prev) =>
      prev.map((item) => {
        if (item.nome !== nome) return item;
        const idx = STATUS_CYCLE.findIndex((s) => s.statusType === item.statusType);
        const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
        return { ...item, ...next };
      })
    );
  }

  function handleToggleAula(id) {
    setAulas((prev) =>
      prev.map((a) => (a.id === id ? { ...a, concluida: !a.concluida } : a))
    );
  }

  function handleLogout() {
    logout();
    navigation.replace("Welcome");
  }

  const completedAulas = aulas.filter((a) => a.concluida);
  const weekKm = completedAulas.reduce((sum, a) => sum + a.km, 0);
  const monthKm = 9.4 + weekKm;

  function renderContent() {
    if (activeTab === "aulas") {
      return <Aulas aulas={aulas} onToggleAula={handleToggleAula} />;
    }
    if (activeTab === "progresso") {
      return (
        <Progresso
          completedAulasCount={6 + completedAulas.length}
          totalAulasCount={10}
          monthKm={monthKm}
        />
      );
    }
    if (activeTab === "perfil") {
      return (
        <Perfil
          userName={userName}
          userEmail={userEmail}
          equipmentsCount={equipamentos.length}
          onLogout={handleLogout}
        />
      );
    }
    return (
      <Inicio
        equipamentos={equipamentos}
        onToggleEquipamento={handleToggleEquipamento}
        showOnlyPending={showOnlyPending}
        onTogglePending={() => setShowOnlyPending((v) => !v)}
        userName={userName}
        completedAulasCount={completedAulas.length}
        totalKm={weekKm}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right", "bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FAFD" />
      <View style={styles.content}>{renderContent()}</View>

      <View style={styles.bottomNav}>
        {menu.map((item) => {
          const active = activeTab === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={styles.navItem}
              activeOpacity={0.7}
              onPress={() => setActiveTab(item.id)}
            >
              <View style={[styles.navIconBox, active && styles.navIconBoxActive]}>
                <Text style={[styles.navIcon, active && styles.navIconActive]}>{item.icon}</Text>
              </View>
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
