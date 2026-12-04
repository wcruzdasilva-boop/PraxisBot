// Catálogo único do Guia em Vídeo do PraxisBot (compartilhado entre o app Desktop e o site oficial).
// Para substituir qualquer tutorial animado por uma gravação real no futuro:
//   - Opção A (MP4 próprio): substitua o arquivo correspondente em site/tutoriais/0X-....mp4
//   - Opção B (YouTube): preencha o campo `youtubeUrl` com o link do vídeo (ex.: "https://youtu.be/...")
//     que o player do site passa a incorporar o YouTube automaticamente.
(function (global) {
    'use strict';

    const BASE_URL_SITE = 'https://wcruzdasilva-boop.github.io/PraxisBot/';
    const URL_GUIA_VIDEO = `${BASE_URL_SITE}#guia-video`;

    const CATEGORIAS = Object.freeze([
        'Todas',
        'Início rápido',
        'Rotina diária',
        'Fechamento',
        'Consulta e Mobilidade'
    ]);

    const VIDEOS = Object.freeze([
        Object.freeze({
            id: 'primeiros-passos',
            ordem: 1,
            titulo: '1. Primeiros Passos e Sincronização',
            tituloCurto: 'Primeiros Passos',
            subtitulo: 'Faça login no SIAEP, atualize tudo em 1 clique e entenda a tela Hoje e Horário.',
            categoria: 'Início rápido',
            duracao: '0:27',
            duracaoSegundos: 27,
            icone: '🚀',
            arquivoVideo: './tutoriais/01-primeiros-passos.mp4',
            arquivoPoster: './tutoriais/01-primeiros-passos.jpg',
            youtubeUrl: '',
            contextoApp: 'schedule',
            passos: Object.freeze([
                'Clique em Abrir SIAEP e faça login normalmente (o PraxisBot nunca toca na sua senha nem no reCAPTCHA).',
                'Clique em Atualizar dados no topo: em um único clique o app sincroniza Turmas, Horários, Estudantes e Aulas.',
                'Use a tela inicial Hoje e Horário para abrir Chamada, Aula ou Diário direto dos cartões do dia.'
            ]),
            dica: 'Os 12 feriados estaduais do Maranhão e nacionais já vêm cadastrados com virada automática de ano.'
        }),
        Object.freeze({
            id: 'chamada-frequencia',
            ordem: 2,
            titulo: '2. Chamada e Frequência no Editor Visual',
            tituloCurto: 'Chamada e Frequência',
            subtitulo: 'Marque P, F, FJ e códigos especiais com previsão de datas e destaque de aulas já lançadas.',
            categoria: 'Rotina diária',
            duracao: '0:29',
            duracaoSegundos: 29,
            icone: '✅',
            arquivoVideo: './tutoriais/02-chamada-frequencia.mp4',
            arquivoPoster: './tutoriais/02-chamada-frequencia.jpg',
            youtubeUrl: '',
            contextoApp: 'FREQUENCIA',
            passos: Object.freeze([
                'Abra uma fila de Chamada pelo cartão de Hoje ou na aba Filas: os estudantes carregam em ordem alfabética.',
                'Use os botões táteis P, F, FJ, o seletor de códigos especiais (FA, FE, FG, FT, FAT) ou Todos P / Todos F.',
                'Confira as datas previstas no Preview: datas já lançadas ficam em vermelho e são puladas automaticamente.'
            ]),
            dica: 'Prefere colar do Excel? Clique em Colar planilha para alternar instantaneamente sem perder seus dados.'
        }),
        Object.freeze({
            id: 'aulas-e-ia',
            ordem: 3,
            titulo: '3. Registro de Aulas e Gerador com IA',
            tituloCurto: 'Aulas e IA (Gemini)',
            subtitulo: 'Cadastre tema e descrição em cartões, pule feriados e gere cronogramas com Google Gemini.',
            categoria: 'Rotina diária',
            duracao: '0:29',
            duracaoSegundos: 29,
            icone: '📘',
            arquivoVideo: './tutoriais/03-aulas-e-ia.mp4',
            arquivoPoster: './tutoriais/03-aulas-e-ia.jpg',
            youtubeUrl: '',
            contextoApp: 'AULAS',
            passos: Object.freeze([
                'Escolha disciplina, período, data inicial e toque nos chips das turmas que receberão o mesmo plano.',
                'Preencha Tema e Descrição em cada cartão (com data prevista ao vivo) ou clique em Gerar com IA (Gemini).',
                'Revise no Preview quais datas estão livres ou já registradas e clique em Executar fila no SIAEP.'
            ]),
            dica: 'A geração de aulas por IA usa sua própria chave gratuita do Google AI Studio e é exclusiva da Licença Anual.'
        }),
        Object.freeze({
            id: 'avaliacoes',
            ordem: 4,
            titulo: '4. Cadastro de Avaliações no SIAEP',
            tituloCurto: 'Avaliações',
            subtitulo: 'Agende de 1 a 5 instrumentos avaliativos por turma respeitando seu horário semanal.',
            categoria: 'Fechamento',
            duracao: '0:25',
            duracaoSegundos: 25,
            icone: '📝',
            arquivoVideo: './tutoriais/04-avaliacoes.mp4',
            arquivoPoster: './tutoriais/04-avaliacoes.jpg',
            youtubeUrl: '',
            contextoApp: 'AVALIACOES',
            passos: Object.freeze([
                'Selecione o tipo Avaliações, informe disciplina, período, data inicial e o intervalo de aulas entre elas.',
                'Toque nos chips dos instrumentos avaliativos na ordem desejada (de 1 a 5, sem repetir).',
                'Inicie no SIAEP: o app cria cada avaliação com a respectiva recuperação paralela e pula datas já ocupadas.'
            ]),
            dica: 'Se o SIAEP estiver instável, ative "Tentar novamente" em Opções avançadas para retomada automática.'
        }),
        Object.freeze({
            id: 'notas-e-media',
            ordem: 5,
            titulo: '5. Notas, Recuperação Paralela e Média',
            tituloCurto: 'Notas e Média Bimestral',
            subtitulo: 'Cadastre notas com coluna de recuperação ao lado (< 6,0) e veja a média bimestral ao vivo.',
            categoria: 'Fechamento',
            duracao: '0:31',
            duracaoSegundos: 31,
            icone: '📊',
            arquivoVideo: './tutoriais/05-notas-e-media.mp4',
            arquivoPoster: './tutoriais/05-notas-e-media.jpg',
            youtubeUrl: '',
            contextoApp: 'NOTAS',
            passos: Object.freeze([
                'Em Notas, cada avaliação (+ Nova avaliação) cria automaticamente sua coluna de Recuperação Paralela ao lado.',
                'Digite a nota e avance com Enter: o campo Rec. só libera para estudantes com nota inferior a 6,0.',
                'Confira no Preview a Média bimestral oficial (máx(Nota, Rec.) / total de avaliações) e envie ao SIAEP.'
            ]),
            dica: 'No mapeamento do SIAEP, colunas de recuperação em branco já vêm desmarcadas automaticamente.'
        }),
        Object.freeze({
            id: 'diario-e-boletins',
            ordem: 6,
            titulo: '6. Diário Local, Boletins e Atividades',
            tituloCurto: 'Diário e Relatórios',
            subtitulo: 'Consulte dados offline, emita relatórios bimestral/anual em CSV e audite execuções.',
            categoria: 'Consulta e Mobilidade',
            duracao: '0:27',
            duracaoSegundos: 27,
            icone: '📚',
            arquivoVideo: './tutoriais/06-diario-e-boletins.mp4',
            arquivoPoster: './tutoriais/06-diario-e-boletins.jpg',
            youtubeUrl: '',
            contextoApp: 'data',
            passos: Object.freeze([
                'Abra a aba Diário para consultar aulas, frequências, avaliações e notas mesmo sem acessar o portal.',
                'Gere Relatório bimestral, Relatório anual ou Frequência por data e clique em Exportar CSV.',
                'Na aba Atividades, confira o histórico dos últimos 90 dias em grade por turma e data.'
            ]),
            dica: 'Os relatórios locais são somente consultivos e nunca alteram nada no SIAEP.'
        }),
        Object.freeze({
            id: 'tablet-e-sincronizacao',
            ordem: 7,
            titulo: '7. PraxisBot Tablet Offline na Sala de Aula',
            tituloCurto: 'PraxisBot Tablet',
            subtitulo: 'Pareie via QR Code criptografado (E2EE), faça chamada sem internet e envie ao PC.',
            categoria: 'Consulta e Mobilidade',
            duracao: '0:29',
            duracaoSegundos: 29,
            icone: '📱',
            arquivoVideo: './tutoriais/07-tablet-e-sincronizacao.mp4',
            arquivoPoster: './tutoriais/07-tablet-e-sincronizacao.jpg',
            youtubeUrl: '',
            contextoApp: 'settings',
            passos: Object.freeze([
                'No PC, abra Ajustes → Conta e Tablet para exibir o QR Code ou código de pareamento criptografado.',
                'No tablet ou celular, abra o PraxisBot Tablet, leia o QR Code e instale na tela inicial.',
                'Registre chamadas, aulas ou notas sem internet na sala e toque em Salvar e executar no PC.'
            ]),
            dica: 'O PraxisBot Tablet é incluído sem descontar a cota de até 2 computadores da sua licença.'
        })
    ]);

    function extrairIdYoutube(url = '') {
        const bruto = String(url || '').trim();
        if (!bruto) return '';
        const padroes = [
            /^https?:\/\/(?:www\.|m\.)?youtu\.be\/([A-Za-z0-9_-]{11})(?:[?&#/]|$)/i,
            /^https?:\/\/(?:www\.|m\.)?youtube\.com\/watch\?[^#]*\bv=([A-Za-z0-9_-]{11})(?:[&#]|$)/i,
            /^https?:\/\/(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:embed|shorts)\/([A-Za-z0-9_-]{11})(?:[?&#/]|$)/i
        ];
        for (const rx of padroes) {
            const match = bruto.match(rx);
            if (match) return match[1];
        }
        return '';
    }

    function localizarVideoPorId(id = '') {
        const alvo = String(id || '').trim().toLowerCase();
        return VIDEOS.find(v => v.id === alvo) || VIDEOS[0];
    }

    function localizarVideoPorContexto(contexto = '') {
        const alvo = String(contexto || '').trim();
        if (!alvo) return VIDEOS[0];
        return VIDEOS.find(v => v.contextoApp === alvo)
            || VIDEOS.find(v => v.contextoApp.toUpperCase() === alvo.toUpperCase())
            || VIDEOS[0];
    }

    function listarPorCategoria(categoria = 'Todas') {
        const alvo = String(categoria || 'Todas').trim();
        if (!alvo || alvo === 'Todas') return VIDEOS.slice();
        return VIDEOS.filter(v => v.categoria === alvo);
    }

    function obterUrlVideoNoSite(id = '', baseUrl = BASE_URL_SITE) {
        const base = String(baseUrl || BASE_URL_SITE).replace(/\/?$/, '/');
        const video = localizarVideoPorId(id);
        return `${base}?video=${encodeURIComponent(video.id)}#guia-video`;
    }

    function resolverFonteVideo(video, { baseUrl = '' } = {}) {
        const alvo = typeof video === 'string' ? localizarVideoPorId(video) : (video || VIDEOS[0]);
        const ytId = extrairIdYoutube(alvo.youtubeUrl);
        if (ytId) {
            return {
                tipo: 'youtube',
                youtubeId: ytId,
                embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0`,
                poster: baseUrl
                    ? `${String(baseUrl).replace(/\/?$/, '/')}${alvo.arquivoPoster.replace(/^\.\//, '')}`
                    : alvo.arquivoPoster
            };
        }
        const prefixo = baseUrl ? `${String(baseUrl).replace(/\/?$/, '/')}` : '';
        return {
            tipo: 'mp4',
            src: prefixo ? `${prefixo}${alvo.arquivoVideo.replace(/^\.\//, '')}` : alvo.arquivoVideo,
            poster: prefixo ? `${prefixo}${alvo.arquivoPoster.replace(/^\.\//, '')}` : alvo.arquivoPoster
        };
    }

    const api = Object.freeze({
        BASE_URL_SITE,
        URL_GUIA_VIDEO,
        CATEGORIAS,
        VIDEOS,
        extrairIdYoutube,
        localizarVideoPorId,
        localizarVideoPorContexto,
        listarPorCategoria,
        obterUrlVideoNoSite,
        resolverFonteVideo
    });

    global.SiaepVideoGuideModel = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
