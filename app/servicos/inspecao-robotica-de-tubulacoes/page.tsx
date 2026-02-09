import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Badge } from "@/components/badge";
import { ArrowRight, Bot, CheckCircle2, Camera, Zap, Shield, Target, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Inspeção Robótica de Tubulações - Precisão e Eficiência | GeoView",
  description: "Serviços especializados em inspeção robótica de tubulações com tecnologia de ponta. Diagnóstico preciso sem intervenções invasivas para redes de saneamento, indústria e infraestrutura urbana.",
  keywords: [
    "inspeção robótica",
    "inspeção de tubulações",
    "CCTV tubulações",
    "inspeção de esgoto",
    "inspeção de água",
    "robô para tubulações",
    "diagnóstico de tubulações",
    "manutenção preventiva",
    "integridade de tubulações",
    "inspeção não invasiva",
    "tecnologia robótica",
    "análise de tubulações",
    "detecção de vazamentos",
    "inspeção de galerias",
    "geofísica aplicada"
  ],
  openGraph: {
    title: "Inspeção Robótica de Tubulações - Precisão e Eficiência | GeoView",
    description: "Tecnologia avançada de inspeção robótica para diagnóstico preciso da integridade de tubulações sem intervenções invasivas.",
    type: "website",
  },
  alternates: {
    canonical: "/servicos/inspecao-robotica-de-tubulacoes",
  },
};

const vantagens = [
  {
    titulo: "Precisão Incomparável",
    descricao: "Robôs equipados com câmeras de alta definição e sensores avançados capturam imagens e dados detalhados do interior da tubulação, identificando com exatidão fissuras, corrosão, incrustações, deslocamentos e outros defeitos.",
    icon: Target
  },
  {
    titulo: "Eficiência Operacional",
    descricao: "A inspeção pode ser realizada rapidamente, muitas vezes com o sistema em operação ou com mínima interrupção, reduzindo o tempo de inatividade e os custos associados.",
    icon: Zap
  },
  {
    titulo: "Segurança Aprimorada",
    descricao: "Elimina a necessidade de entrada humana em espaços confinados ou ambientes perigosos, protegendo a equipe e minimizando riscos.",
    icon: Shield
  },
  {
    titulo: "Acesso a Áreas de Difícil Alcance",
    descricao: "Nossos robôs são projetados para navegar em tubulações de diversos diâmetros e complexidades, incluindo curvas acentuadas e longos trechos.",
    icon: Bot
  },
  {
    titulo: "Dados Confiáveis para Tomada de Decisão",
    descricao: "Os relatórios gerados a partir da inspeção fornecem informações concretas para o planejamento de manutenções preventivas e corretivas, otimizando investimentos e prolongando a vida útil da infraestrutura.",
    icon: Award
  }
];

const equipamentos = [
  {
    titulo: "Câmeras CCTV HD",
    descricao: "Para visualização em tempo real e gravação de imagens e vídeos de alta qualidade."
  },
  {
    titulo: "Iluminação LED Potente",
    descricao: "Garante visibilidade clara mesmo em ambientes escuros e com sujidade."
  },
  {
    titulo: "Sistemas de Locomoção Adaptáveis",
    descricao: "Rodas para garantir mobilidade em diferentes tipos de tubos e condições."
  },
  {
    titulo: "Dimensões Variadas",
    descricao: "Inspeção em diferentes tipos e dimensões de tubulações: 300 mm à 1.500 mm (outras dimensões podem ser avaliadas)."
  }
];

const aplicacoes = [
  "Redes de Saneamento: Esgoto, água potável, galerias pluviais",
  "Indústria Petrolífera e Gás: Oleodutos, gasodutos, linhas de processo",
  "Indústria Química e Petroquímica: Tubulações de transporte de fluidos corrosivos ou perigosos",
  "Sistemas de HVAC: Dutos de ventilação e climatização",
  "Energia: Tubulações em usinas e termelétricas",
  "Construção Civil: Inspeção de novas instalações ou monitoramento de estruturas existentes"
];

const diferencial = [
  {
    titulo: "Tecnologia de Ponta",
    descricao: "Investimos continuamente nos mais avançados equipamentos robóticos disponíveis no mercado."
  },
  {
    titulo: "Equipe Especializada",
    descricao: "Nossos técnicos são altamente treinados e certificados na operação e análise de dados de inspeções robóticas."
  },
  {
    titulo: "Relatórios Abrangentes",
    descricao: "Entregamos relatórios claros, concisos e baseados em evidências, com análises aprofundadas e sugestões de plano de ação."
  },
  {
    titulo: "Compromisso com Qualidade e Segurança",
    descricao: "Seguimos as mais rigorosas normas de segurança e qualidade em todas as nossas operações."
  }
];

export default function InspecaoRoboticaTubulacoesPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            Serviços de Inspeção
          </Badge>
          <h1 className="mb-6 text-4xl md:text-5xl font-bold text-white">
            Inspeção Robótica de Tubulações: Precisão e Eficiência para a Integridade da Sua Infraestrutura
          </h1>
          <p className="text-xl max-w-3xl text-white/90 mb-8">
            Soluções avançadas de inspeção robótica de tubulações, garantindo um diagnóstico preciso e detalhado, sem a necessidade de intervenções invasivas e onerosas.
          </p>
          <Button asChild variant="outline" size="lg" className="bg-white text-primary hover:bg-white/90 border-white">
            <Link href="/contato">
              Solicite um Orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Introdução */}
      <section className="py-16 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Por que a Integridade de Tubulações é Crucial?</h2>
            <p className="text-lg text-muted-foreground mb-6">
              A integridade de redes de tubulações é crucial para a operação segura e eficiente de indústrias, saneamento e infraestrutura urbana. Vazamentos, obstruções e danos estruturais podem levar a perdas financeiras significativas, impactos ambientais e interrupções operacionais.
            </p>
            <p className="text-lg text-muted-foreground">
              Na GeoView, oferecemos soluções avançadas de inspeção robótica de tubulações, garantindo um diagnóstico preciso e detalhado, sem a necessidade de intervenções invasivas e onerosas.
            </p>
          </div>
        </div>
      </section>

      {/* Por que Escolher */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-slate-50 dark:from-blue-950/20 dark:to-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Por que a Inspeção Robótica é a Escolha Inteligente?</h2>
            <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
              As metodologias tradicionais de inspeção muitas vezes são limitadas em alcance, demoradas e exigem a interrupção das operações. Nossos sistemas robóticos de última geração superam essas barreiras, proporcionando:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vantagens.map((vantagem, index) => (
                <Card key={index} className="border-none shadow-soft hover-lift">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                      <vantagem.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{vantagem.titulo}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{vantagem.descricao}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-16 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Como Funciona Nossa Tecnologia de Inspeção Robótica?</h2>
            <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
              Utilizamos robôs projetados especificamente para ambientes internos de tubulações. Os dados coletados são transmitidos em tempo real para uma estação de controle externa, onde nossos especialistas monitoram o processo, interpretam as informações e geram relatórios detalhados com recomendações específicas.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {equipamentos.map((equipamento, index) => (
                <Card key={index} className="border-none shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-3">
                      <Camera className="h-6 w-6 text-primary" />
                      {equipamento.titulo}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{equipamento.descricao}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Galeria de Imagens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-soft overflow-hidden">
                <div className="relative w-full h-64">
                  <Image
                    src="/inspecao-robotica-de-tubulacoes/robo-1.png"
                    alt="Robô de inspeção robótica de tubulações - Equipamento de última geração"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">Equipamento Robótico</CardTitle>
                  <CardDescription>
                    Tecnologia de ponta para inspeção interna de tubulações
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-none shadow-soft overflow-hidden">
                <div className="relative w-full h-64">
                  <Image
                    src="/inspecao-robotica-de-tubulacoes/robo-2.png"
                    alt="Robô de inspeção em ação dentro de tubulação - Captura de imagens em alta definição"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">Inspeção em Ação</CardTitle>
                  <CardDescription>
                    Captura de imagens e dados em tempo real durante a inspeção
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-none shadow-soft overflow-hidden">
                <div className="relative w-full h-64">
                  <Image
                    src="/inspecao-robotica-de-tubulacoes/robo-3.png"
                    alt="Sistema de controle e monitoramento de inspeção robótica - Estação de controle externa"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">Estação de Controle</CardTitle>
                  <CardDescription>
                    Monitoramento em tempo real e análise de dados pelos especialistas
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-none shadow-soft overflow-hidden">
                <div className="relative w-full h-64">
                  <Image
                    src="/inspecao-robotica-de-tubulacoes/robo-4.png"
                    alt="Detalhes do robô de inspeção - Câmeras e sensores avançados"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">Tecnologia Avançada</CardTitle>
                  <CardDescription>
                    Câmeras HD e sensores para diagnóstico preciso de defeitos
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Aplicações */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-slate-50 dark:from-blue-950/20 dark:to-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Aplicações Abrangentes</h2>
            <p className="text-lg text-muted-foreground mb-8 text-center max-w-3xl mx-auto">
              Nossos serviços são ideais para uma vasta gama de setores e aplicações, incluindo:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aplicacoes.map((aplicacao, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{aplicacao}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nosso Diferencial */}
      <section className="py-16 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Nosso Diferencial</h2>
            <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
              A GeoView se destaca por:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {diferencial.map((item, index) => (
                <Card key={index} className="border-none shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-xl">{item.titulo}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{item.descricao}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white text-3xl font-bold">Proteja seu Investimento e Garanta a Longevidade da Sua Infraestrutura</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Entre em contato conosco hoje mesmo para uma consulta e descubra como a inspeção robótica pode otimizar a manutenção das suas tubulações.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild variant="outline" size="lg" className="bg-white text-primary hover:bg-white/90 border-white">
              <Link href="/contato">
                Solicite um Orçamento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="text-white border-white hover:bg-white/10">
              <Link href="/servicos">
                Ver Outros Serviços
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
