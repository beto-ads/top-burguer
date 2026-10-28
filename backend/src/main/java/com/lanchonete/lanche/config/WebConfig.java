package com.lanchonete.lanche.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${app.upload.dir}")
    private String diretorioUpload;

    public void addResourceHandlers(ResourceHandlerRegistry registro){
        registro.addResourceHandler("/uploads/**")
                .addResourceLocations("File:" + diretorioUpload + "/");
    }
}
