package com.turmaa.helpdesk.config;

import java.util.Arrays;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpMethod; // Importado para usar HttpMethod.GET
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.authentication.AuthenticationManager; // Importado para o Bean
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.turmaa.helpdesk.security.JWTAuthenticationFilter;
import com.turmaa.helpdesk.security.JWTAuthorizationFilter; // Importado
import com.turmaa.helpdesk.security.JWTUtil;

@EnableWebSecurity
public class SecurityConfig extends WebSecurityConfigurerAdapter{
	
    // Definimos rotas públicas que não exigem autenticação
    private static final String[] PUBLIC_MATCHES = { "/h2-console/**" };
    
    // Rotas que permitem requisições POST sem autenticação (como /clientes/create, se necessário)
    private static final String[] PUBLIC_MATCHERS_POST = { "/clientes" };

    @Autowired
    private Environment env;

    @Autowired
    private JWTUtil jwtUtil;

    @Autowired
    private UserDetailsService userDetailsService;
    
    // Adiciona o AuthenticationManager como Bean, essencial para o JWTAuthenticationFilter
    @Override
    @Bean
    public AuthenticationManager authenticationManagerBean() throws Exception {
        return super.authenticationManagerBean();
    }

    @Override
    protected void configure(HttpSecurity http) throws Exception {

        if (Arrays.asList(env.getActiveProfiles()).contains("test")) {
          
            http.headers().frameOptions().disable();
        }

        http.cors().and().csrf().disable();

        // --- CORREÇÃO DE AUTORIZAÇÃO APLICADA AQUI ---
        http.authorizeRequests()
            // 1. Libera POST para rotas como criação de cliente
            .antMatchers(HttpMethod.POST, PUBLIC_MATCHERS_POST).permitAll()
            
            // 2. Libera o H2 console
            .antMatchers(PUBLIC_MATCHES).permitAll()
            
            // 3. Libera o GET /tecnicos para todos os perfis autenticados, inclusive CLIENTE
            .antMatchers(HttpMethod.GET, "/tecnicos").hasAnyRole("ADMIN", "TECNICO", "CLIENTE") 
            
            // 4. Libera o GET /clientes para todos os perfis autenticados, inclusive CLIENTE
            .antMatchers(HttpMethod.GET, "/clientes").hasAnyRole("ADMIN", "TECNICO", "CLIENTE") 

            // 5. Todas as outras rotas precisam apenas de um token válido
            .anyRequest().authenticated(); 
        // ---------------------------------------------

        http.addFilter(new JWTAuthenticationFilter(authenticationManager(), jwtUtil));
        
        // Deve ser importado explicitamente: com.turmaa.helpdesk.security.JWTAuthorizationFilter
        http.addFilter(new JWTAuthorizationFilter(authenticationManager(), jwtUtil, userDetailsService));

        http.sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS);
    }

    @Override
    protected void configure(AuthenticationManagerBuilder auth) throws Exception {

        auth.userDetailsService(userDetailsService).passwordEncoder(bCryptPasswordEncoder());
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration().applyPermitDefaultValues();

        configuration.setAllowedMethods(Arrays.asList("POST", "GET", "PUT", "DELETE", "OPTIONS"));

        final UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {

        return new BCryptPasswordEncoder();
    }

}