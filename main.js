$(document).ready(function() {

        $('#carousel-imagens').slick({
            autoplay: true
        });

        $('.menu-hamburguer').click(function() {
            $('nav').slideToggle();
        });

        $('#telefone').mask('(00) 00000-0000', {
            placeholder: '(__) _____-____'
        });

        $('form').validate({
            rules: {
                nome: { required: true },
                email: {
                    required: true,
                    email: true
                },
                telefone: { required: true },
                mensagem: { required: true },
                veiculoDeInteresse: { required: false }
            },

            messages: {
                nome: "Por favor, insira seu nome.",
                telefone: "Por favor, insira seu telefone.",
                email: {
                    required: "Por favor, insira seu email.",
                    email: "Por favor, insira um email válido."
            },
                mensagem: "Por favor, insira sua mensagem.",
                veiculoDeInteresse: "Por favor, insira o veículo de interesse."
        }
        });

        $('.lista-veiculos button').click(function() {
            const destino= $('#contato');
            const nomeVeiculo = $(this).parent().find('h3').text();
            $('html').animate({
                scrollTop: destino.offset().top
            }, 1000)
                
            $('#veiculoDeInteresse').val(nomeVeiculo);
            
        });
    });