export const glints = /* glsl */ `
  uniform vec3 uGlints; // cars, streets and windows

  vec2 glintLobes(vec3 ray, vec3 sun, vec2 focus) {
    vec3 delta = ray - sun;
    return exp2(-focus * dot(delta, delta));
  }

  vec4 glintColor(vec4 base, float energy) {
    if (energy < 0.001) return base;
    float cover = 1.0 - smoothstep(0.13, 1.08, energy);
    vec3 color = min(vec3(1.0), base.rgb + vec3(1.35, 1.16, 0.86) * energy);
    #ifdef GLINT_PLATE
    return vec4(color * cover, cover);
    #else
    // Composite against white without borrowing the surface's alpha.
    return vec4(mix(vec3(1.0), color, cover), base.a);
    #endif
  }
`;
