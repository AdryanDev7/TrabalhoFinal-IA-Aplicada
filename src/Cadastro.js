import React, { useState } from 'react';
import './Cadastro.css';

const Cadastro = () => {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        dataNascimento: '',
        generoPreferido: '',
        plataforma: ''
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Limpar erro do campo quando o usuário começar a digitar
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.nome.trim()) {
            newErrors.nome = 'Nome é obrigatório';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email é obrigatório';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.senha) {
            newErrors.senha = 'Senha é obrigatória';
        } else if (formData.senha.length < 6) {
            newErrors.senha = 'Senha deve ter pelo menos 6 caracteres';
        }

        if (formData.senha !== formData.confirmarSenha) {
            newErrors.confirmarSenha = 'As senhas não coincidem';
        }

        if (!formData.dataNascimento) {
            newErrors.dataNascimento = 'Data de nascimento é obrigatória';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Simular envio do formulário
            console.log('Dados do cadastro:', formData);
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({
                    nome: '',
                    email: '',
                    senha: '',
                    confirmarSenha: '',
                    dataNascimento: '',
                    generoPreferido: '',
                    plataforma: ''
                });
            }, 3000);
        }
    };

    return (
        <div className="cadastro-container">
            <div className="cadastro-content">
                <div className="cadastro-header">
                    <h1 className="cadastro-title">
                        <span className="title-icon">🎮</span>
                        Criar Conta
                        <span className="title-icon">🎮</span>
                    </h1>
                    <p className="cadastro-subtitle">Junte-se à nossa comunidade gamer!</p>
                </div>

                {submitted ? (
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <h2>Conta criada com sucesso!</h2>
                        <p>Bem-vindo à Game Zone, {formData.nome}!</p>
                    </div>
                ) : (
                    <form className="cadastro-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="nome">
                                <span className="label-icon">👤</span>
                                Nome Completo
                            </label>
                            <input
                                type="text"
                                id="nome"
                                name="nome"
                                value={formData.nome}
                                onChange={handleChange}
                                className={errors.nome ? 'input-error' : ''}
                                placeholder="Digite seu nome completo"
                            />
                            {errors.nome && <span className="error-message">{errors.nome}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">
                                <span className="label-icon">📧</span>
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={errors.email ? 'input-error' : ''}
                                placeholder="seuemail@exemplo.com"
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="senha">
                                    <span className="label-icon">🔒</span>
                                    Senha
                                </label>
                                <input
                                    type="password"
                                    id="senha"
                                    name="senha"
                                    value={formData.senha}
                                    onChange={handleChange}
                                    className={errors.senha ? 'input-error' : ''}
                                    placeholder="Mínimo 6 caracteres"
                                />
                                {errors.senha && <span className="error-message">{errors.senha}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="confirmarSenha">
                                    <span className="label-icon">🔒</span>
                                    Confirmar Senha
                                </label>
                                <input
                                    type="password"
                                    id="confirmarSenha"
                                    name="confirmarSenha"
                                    value={formData.confirmarSenha}
                                    onChange={handleChange}
                                    className={errors.confirmarSenha ? 'input-error' : ''}
                                    placeholder="Confirme sua senha"
                                />
                                {errors.confirmarSenha && <span className="error-message">{errors.confirmarSenha}</span>}
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="dataNascimento">
                                <span className="label-icon">📅</span>
                                Data de Nascimento
                            </label>
                            <input
                                type="date"
                                id="dataNascimento"
                                name="dataNascimento"
                                value={formData.dataNascimento}
                                onChange={handleChange}
                                className={errors.dataNascimento ? 'input-error' : ''}
                            />
                            {errors.dataNascimento && <span className="error-message">{errors.dataNascimento}</span>}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="generoPreferido">
                                    <span className="label-icon">🎯</span>
                                    Gênero Favorito
                                </label>
                                <select
                                    id="generoPreferido"
                                    name="generoPreferido"
                                    value={formData.generoPreferido}
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione um gênero</option>
                                    <option value="acao">Ação</option>
                                    <option value="aventura">Aventura</option>
                                    <option value="rpg">RPG</option>
                                    <option value="estrategia">Estratégia</option>
                                    <option value="fps">FPS</option>
                                    <option value="esportes">Esportes</option>
                                    <option value="luta">Luta</option>
                                    <option value="corrida">Corrida</option>
                                    <option value="puzzle">Puzzle</option>
                                    <option value="outros">Outros</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="plataforma">
                                    <span className="label-icon">💻</span>
                                    Plataforma Principal
                                </label>
                                <select
                                    id="plataforma"
                                    name="plataforma"
                                    value={formData.plataforma}
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione uma plataforma</option>
                                    <option value="pc">PC</option>
                                    <option value="playstation">PlayStation</option>
                                    <option value="xbox">Xbox</option>
                                    <option value="nintendo">Nintendo Switch</option>
                                    <option value="mobile">Mobile</option>
                                    <option value="outros">Outros</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="submit-button">
                            <span className="button-text">Criar Conta</span>
                            <span className="button-icon">🚀</span>
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Cadastro;

