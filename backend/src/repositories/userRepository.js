const pool = require('../database/db')

// Aceite dos termos necessários
exports.buscarAceiteConta = async (usuarioId, termosVersao) => {
    const result = await pool.query(
        `SELECT termos_versao, termos_aceitos_em, maioridade_declarada_em
         FROM account_acceptances
         WHERE usuario_id = $1
           AND termos_versao = $2`,
        [usuarioId, termosVersao]
    )

    return result.rows[0] || null
}

exports.registrarAceiteConta = async (usuarioId, termosVersao) => {
    await pool.query(
        `INSERT INTO account_acceptances (usuario_id, termos_versao)
         VALUES ($1, $2)
         ON CONFLICT (usuario_id, termos_versao)
         DO NOTHING`,
        [usuarioId, termosVersao]
    )
}

exports.registrarUsuario = async (nome, email, senha) => {
    const result = await pool.query(
        `INSERT INTO usuarios (nome, email, senha, email_verificado, provider)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, nome, email`,
        [nome, email, senha, false, 'local']
    )
    return result.rows[0] || null
}

// Inserir usuário a partir do google id
exports.createGoogleUser = async({ nome, email, googleId }) => {
    const result = await pool.query(
        `INSERT INTO usuarios (nome, email, senha, email_verificado, email_verificado_em, provider, google_id)
        VALUES
            ($1, $2, $3, true, CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo', 'google', $4)
        RETURNING id, nome, email, email_verificado, tema`,
        [nome, email, '', googleId]
    )

    return result.rows[0] || null
}

// Adicionar google id
exports.linkGoogleAccount = async (usuarioId, googleId) => {
    const result = await pool.query(
        `UPDATE usuarios
        SET google_id = $1,
            email_verificado = true,
            email_verificado_em = COALESCE(email_verificado_em, CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'),
            updated_at = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'
        WHERE id = $2
        RETURNING id, nome, email, email_verificado,tema`,
        [googleId, usuarioId]
    )

    return result.rows[0] || null
}

exports.findPublicById = async (id) => {
    const result = await pool.query(
        `SELECT id, nome, email, created_at, tema
        FROM usuarios
        WHERE id = $1`,
        [id]
    )
    return result.rows[0] || null
}

// Busca por email, usada em atualizar email, retorna senha
exports.findByEmail = async (id) => {
    const result = await pool.query(
        `SELECT id, nome, email, senha
        FROM usuarios
        WHERE id = $1`,
        [id]
    )
    return result.rows[0] || null
}

// Verificação de email já existente em atualizar email
exports.findByEmailExceptUser = async (email, id) => {
    const result = await pool.query(
        `SELECT id
        FROM usuarios
        WHERE email = $1 
        AND id <> $2`, // Retorna dados excluindo ele próprio
        [email, id]
    )
    return result.rows[0] || null
}

// Busca usuário pelo google id
exports.findByGoogleId = async (googleId) => {
    const result = await pool.query(
        `SELECT id, nome, email, email_verificado, tema
        FROM usuarios
        WHERE google_id = $1`,
        [googleId]
    )

    return result.rows[0] || null
}

// Confirmação de verificação de email
// Em troca de email
exports.setNovoEmailVerificado = async (usuario_id, novo_email) => {
    await pool.query(
        `UPDATE usuarios
        SET email = $1,
            email_verificado = true,
            email_verificado_em = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo',
            updated_at = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'
        WHERE id = $2`,
        [novo_email, usuario_id]
    )
}

// Busca do usuário via email
// Usada em verificação de email
exports.getUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT id, nome, email, email_verificado
        FROM usuarios
        WHERE email = $1`,
        [email]
    )
    return result.rows[0] || null
}

// Busca usuário via email
// Usada no login
exports.getUserByEmailLogin = async(email) => {
    const result = await pool.query(
        'SELECT id, nome, email, senha, email_verificado, tema from usuarios WHERE email = $1',
        [email]
    )
    return result.rows[0] || null
}

// Em cadastro
exports.setEmailVerificado = async (usuario_id) => {
    await pool.query(
        `UPDATE usuarios
        SET email_verificado = true,
            email_verificado_em = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo',
            updated_at = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'
        WHERE id = $1`,
        [usuario_id]
    )
}

// Retorna a senha para atualização de senha
exports.getSenha = async(id) => {
    const result = await pool.query(
        `SELECT senha
        FROM usuarios
        WHERE id = $1`,
        [id]
    )
    return result.rows[0]?.senha || null
}

// Retorna se email ja esta cadastrado (usado no cadastro de usuario)
exports.emailExists = async (email) => {
    const result = await pool.query(
        `SELECT EXISTS (
            SELECT 1
            FROM usuarios
            WHERE email = $1
        ) AS exists`,
        [email]
    )

    return result.rows[0].exists
}

exports.usuarioExistePorId = async (id) => {
    const result = await pool.query(
        `SELECT EXISTS (
            SELECT 1
            FROM usuarios
            WHERE id = $1
        ) AS existe`,
        [id]
    )

    return result.rows[0].existe
}

exports.updateName = async (id, nome) => {
    const result = await pool.query(
        `UPDATE usuarios 
        SET nome = $1,
            updated_at = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'
        WHERE id = $2
        RETURNING id, nome, email, created_at, tema`,
        [nome, id]
    ) 
    return result.rows[0] || null
}

exports.updateSenha = async(id, senha) => {
    await pool.query(
        `UPDATE usuarios
        SET senha = $1,
            updated_at = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'
        WHERE id = $2`,
        [senha, id]
    )
}

exports.updateTheme = async (id, tema) => {
    const result = await pool.query(
        `UPDATE usuarios
        SET tema = $1,
            updated_at = CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo'
        WHERE id = $2
        RETURNING id, nome, email, created_at, tema`,
        [tema, id]
    )
    return result.rows[0] || null
}

//Exclusão de conta
exports.registrarSolicitacaoExclusao = async (usuarioId, email, tokenHash, expires_at) => {
    await pool.query(
        `INSERT INTO account_deletion_tokens (usuario_id, email_destino, token_hash, expires_at)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (usuario_id)
        DO UPDATE SET
            email_destino = EXCLUDED.email_destino,
            token_hash = EXCLUDED.token_hash,
            expires_at = EXCLUDED.expires_at,
            created_at = CURRENT_TIMESTAMP`,
        [usuarioId, email, tokenHash, expires_at]
    )
}

exports.removerSolicitacaoExclusaoPorToken = async (usuarioId, tokenHash) => {
    await pool.query(
        `DELETE FROM account_deletion_tokens
         WHERE usuario_id = $1
           AND token_hash = $2`,
        [usuarioId, tokenHash]
    )
}

exports.confirmarExclusaoPorToken = async (tokenHash) => {
    const conexao = await pool.connect()

    try {
        await conexao.query('BEGIN')

        const solicitacao = await conexao.query(
            `SELECT u.id
             FROM usuarios u
             JOIN account_deletion_tokens t
               ON t.usuario_id = u.id
             WHERE t.token_hash = $1
               AND t.expires_at > CURRENT_TIMESTAMP
               AND t.email_destino = u.email
             FOR UPDATE OF u, t`,
            [tokenHash]
        )

        if (!solicitacao.rows[0]) {
            await conexao.query('ROLLBACK')
            return null
        }

        const result = await conexao.query(
            `DELETE FROM usuarios
             WHERE id = $1
             RETURNING id`,
            [solicitacao.rows[0].id]
        )

        await conexao.query('COMMIT')

        return result.rows[0] || null
    } catch (error) {
        await conexao.query('ROLLBACK')
        throw error
    } finally {
        conexao.release()
    }
}