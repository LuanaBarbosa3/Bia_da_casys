import React, { useState } from 'react';
import '../styles/OrderForm.css';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    nome: '',
    produto: 'Bolo de festa',
    quantidade: '',
    whatsapp: '',
    endereco: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Google Forms Base URL
    const baseUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSe7xptGg3q915JVClWsIqp411_ooyugaX9EHho_OEnm7hffQg/viewform';
    
    // Parameters mapping based on user request
    const params = new URLSearchParams({
      'usp': 'pp_url',
      'entry.1977172012': formData.nome,
      'entry.605987357': formData.produto,
      'entry.1815565006': formData.quantidade,
      'entry.1172449955': formData.whatsapp,
      'entry.489914361': formData.endereco,
    });

    const fullUrl = `${baseUrl}?${params.toString()}`;
    
    // Open Google Forms in a new tab
    window.open(fullUrl, '_blank');
  };

  return (
    <section className="order-section">
      <div className="order-container glass-panel">
        <h3>Faça sua Encomenda</h3>
        <p className="order-subtitle">Preencha os dados abaixo. Você será redirecionado para confirmar no nosso formulário.</p>
        
        <form className="order-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="nome">Nome do cliente *</label>
            <input 
              type="text" 
              id="nome" 
              name="nome" 
              value={formData.nome} 
              onChange={handleChange} 
              required 
              placeholder="Seu nome completo"
            />
          </div>

          <div className="form-group">
            <label htmlFor="produto">Informe o produto desejado *</label>
            <div className="select-wrapper">
              <select 
                id="produto" 
                name="produto" 
                value={formData.produto} 
                onChange={handleChange} 
                required
              >
                <option value="Bolo de festa">Bolo de festa</option>
                <option value="Bolo caseiro">Bolo caseiro</option>
                <option value="Cookies">Cookies</option>
                <option value="Paleta de bolo de cenoura">Paleta de bolo de cenoura</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="quantidade">Quantidade *</label>
            <span className="input-hint">Bolos: quantas pessoas. Cookies/Paletas: unidades.</span>
            <input 
              type="text" 
              id="quantidade" 
              name="quantidade" 
              value={formData.quantidade} 
              onChange={handleChange} 
              required 
              placeholder="Ex: Para 20 pessoas, 10 unidades..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="whatsapp">WhatsApp *</label>
            <input 
              type="tel" 
              id="whatsapp" 
              name="whatsapp" 
              value={formData.whatsapp} 
              onChange={handleChange} 
              required 
              placeholder="(13) 99999-9999"
            />
          </div>

          <div className="form-group">
            <label htmlFor="endereco">Endereço *</label>
            <input 
              type="text" 
              id="endereco" 
              name="endereco" 
              value={formData.endereco} 
              onChange={handleChange} 
              required 
              placeholder="Rua, número, bairro..."
            />
          </div>

          <button type="submit" className="submit-button">
            Confirmar Encomenda
          </button>
        </form>
      </div>
    </section>
  );
};

export default OrderForm;
