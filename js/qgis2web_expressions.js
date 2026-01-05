// Aggregates

// Color

// Conditionals
function fnc_coalesce(values, context) {
    for (i = 0; i < values.length; i++) {
        if (values[i] !== null) {
            return values[i];
        }
        
    }
    return 'ERROR';
};

// Conversions

// Custom

// Date and Time

// Fields and Values

// Fuzzy Matching

// General

// Geometry
function fnc_azimuth(values, context) {
    return false;
};

function fnc_project(values, context) {
    return false;
};

// Math
function fnc_abs(values, context) {
    return Math.abs(values[0]);
};

function fnc_degrees(values, context) {
    return values[0] * (180/Math.PI);
};

function fnc_radians(values, context) {
    return values[0] * (Math.PI/180);
};

function fnc_sqrt(values, context) {
    return Math.sqrt(values[0]);
};

function fnc_cos(values, context) {
    return Math.cos(values[0]);
};

function fnc_sin(values, context) {
    return Math.sin(values[0]);
};

function fnc_tan(values, context) {
    return Math.tan(values[0]);
};

function fnc_asin(values, context) {
    return Math.asin(values[0]);
};

function fnc_acos(values, context) {
    return Math.acos(values[0]);
};

function fnc_atan(values, context) {
    return Math.atan(values[0]);
};

function fnc_atan2(values, context) {
    return Math.atan2(values[0]);
};

function fnc_exp(values, context) {
    return Math.exp(values[0]);
};

function fnc_ln(values, context) {
    return Math.log(values[0]);
};

function fnc_log10(values, context) {
    return Math.log10(values[0]);
};

function fnc_log(values, context) {
    return Math.log(values[0]) / Math.log(values[1]);
};

function fnc_round(values, context) {
    return false;
};

function fnc_rand(values, context) {
    return Math.floor(Math.random()*(values[1]-values[0]+1)+values[0]);
};

function fnc_randf(values, context) {
    return Math.random()*(values[1]-values[0]+1)+values[0];
};

function fnc_max(values, context) {
    return Math.max.apply(this, values);
};

function fnc_min(values, context) {
    return Math.min.apply(this, values);
};

function fnc_clamp(values, context) {
    return false;
};

// Operators

// Record

// String

// TimeManager

// Variables



function fnc_scale_linear(values, context) {
    return false;
};

function fnc_scale_exp(values, context) {
    return false;
};

function fnc_floor(values, context) {
    return false;
};

function fnc_ceil(values, context) {
    return false;
};

function fnc_pi(values, context) {
    return false;
};

function fnc_to_int(values, context) {
    return false;
};

function fnc_to_real(values, context) {
    return false;
};

function fnc_to_string(values, context) {
    return false;
};

function fnc_to_datetime(values, context) {
    return false;
};

function fnc_to_date(values, context) {
    return false;
};

function fnc_to_time(values, context) {
    return false;
};

function fnc_to_interval(values, context) {
    return false;
};

function fnc_if(values, context) {
    return false;
};

function fnc_aggregate(values, context) {
    return false;
};

function fnc_relation_aggregate(values, context) {
    return false;
};

function fnc_count(values, context) {
    return false;
};

function fnc_count_distinct(values, context) {
    return false;
};

function fnc_count_missing(values, context) {
    return false;
};

function fnc_minimum(values, context) {
    return false;
};

function fnc_maximum(values, context) {
    return false;
};

function fnc_sum(values, context) {
    return false;
};

function fnc_mean(values, context) {
    return false;
};

function fnc_median(values, context) {
    return false;
};

function fnc_stdev(values, context) {
    return false;
};

function fnc_range(values, context) {
    return false;
};

function fnc_minority(values, context) {
    return false;
};

function fnc_majority(values, context) {
    return false;
};

function fnc_q1(values, context) {
    return false;
};

function fnc_q3(values, context) {
    return false;
};

function fnc_iqr(values, context) {
    return false;
};

function fnc_min_length(values, context) {
    return false;
};

function fnc_max_length(values, context) {
    return false;
};

function fnc_concatenate(values, context) {
    return false;
};

function fnc_regexp_match(values, context) {
    return false;
};

function fnc_now(values, context) {
    return false;
};

function fnc_age(values, context) {
    return false;
};

function fnc_year(values, context) {
    return false;
};

function fnc_month(values, context) {
    return false;
};

function fnc_week(values, context) {
    return false;
};

function fnc_day(values, context) {
    return false;
};

function fnc_hour(values, context) {
    return false;
};

function fnc_minute(values, context) {
    return false;
};

function fnc_second(values, context) {
    return false;
};

function fnc_day_of_week(values, context) {
    return false;
};

function fnc_lower(values, context) {
    return values[0].toLowerCase();
};

function fnc_upper(values, context) {
    return false;
};

function fnc_title(values, context) {
    return false;
};

function fnc_trim(values, context) {
    return false;
};

function fnc_levenshtein(values, context) {
    return false;
};

function fnc_longest_common_substring(values, context) {
    return false;
};

function fnc_hamming_distance(values, context) {
    return false;
};

function fnc_soundex(values, context) {
    return false;
};

function fnc_char(values, context) {
    return false;
};

function fnc_wordwrap(values, context) {
    return false;
};

function fnc_length(values, context) {
    return false;
};

function fnc_replace(values, context) {
    return false;
};

function fnc_regexp_replace(values, context) {
    return false;
};

function fnc_regexp_substr(values, context) {
    return false;
};

function fnc_substr(values, context) {
    return false;
};

function fnc_concat(values, context) {
    return false;
};

function fnc_strpos(values, context) {
    return false;
};

function fnc_left(values, context) {
    return false;
};

function fnc_right(values, context) {
    return false;
};

function fnc_rpad(values, context) {
    return false;
};

function fnc_lpad(values, context) {
    return false;
};

function fnc_format(values, context) {
    return false;
};

function fnc_format_number(values, context) {
    return false;
};

function fnc_format_date(values, context) {
    return false;
};

function fnc_color_rgb(values, context) {
    return false;
};

function fnc_color_rgba(values, context) {
    return false;
};

function fnc_ramp_color(values, context) {
    return false;
};

function fnc_color_hsl(values, context) {
    return false;
};

function fnc_color_hsla(values, context) {
    return false;
};

function fnc_color_hsv(values, context) {
    return false;
};

function fnc_color_hsva(values, context) {
    return false;
};

function fnc_color_cmyk(values, context) {
    return false;
};

function fnc_color_cmyka(values, context) {
    return false;
};

function fnc_color_part(values, context) {
    return false;
};

function fnc_darker(values, context) {
    return false;
};

function fnc_lighter(values, context) {
    return false;
};

function fnc_set_color_part(values, context) {
    return false;
};

function fnc_area(values, context) {
    return false;
};

function fnc_perimeter(values, context) {
    return false;
};

function fnc_x(values, context) {
    return false;
};

function fnc_y(values, context) {
    return false;
};

function fnc_z(values, context) {
    return false;
};

function fnc_m(values, context) {
    return false;
};

function fnc_point_n(values, context) {
    return false;
};

function fnc_start_point(values, context) {
    return false;
};

function fnc_end_point(values, context) {
    return false;
};

function fnc_nodes_to_points(values, context) {
    return false;
};

function fnc_segments_to_lines(values, context) {
    return false;
};

function fnc_make_point(values, context) {
    return false;
};

function fnc_make_point_m(values, context) {
    return false;
};

function fnc_make_line(values, context) {
    return false;
};

function fnc_make_polygon(values, context) {
    return false;
};

function fnc_x_min(values, context) {
    return false;
};

function fnc_x_max(values, context) {
    return false;
};

function fnc_y_min(values, context) {
    return false;
};

function fnc_y_max(values, context) {
    return false;
};

function fnc_geom_from_wkt(values, context) {
    return false;
};

function fnc_geom_from_gml(values, context) {
    return false;
};

function fnc_relate(values, context) {
    return false;
};

function fnc_intersects_bbox(values, context) {
    return false;
};

function fnc_disjoint(values, context) {
    return false;
};

function fnc_intersects(values, context) {
    return false;
};

function fnc_touches(values, context) {
    return false;
};

function fnc_crosses(values, context) {
    return false;
};

function fnc_contains(values, context) {
    return false;
};

function fnc_overlaps(values, context) {
    return false;
};

function fnc_within(values, context) {
    return false;
};

function fnc_translate(values, context) {
    return false;
};

function fnc_buffer(values, context) {
    return false;
};

function fnc_centroid(values, context) {
    return false;
};

function fnc_point_on_surface(values, context) {
    return false;
};

function fnc_reverse(values, context) {
    return false;
};

function fnc_exterior_ring(values, context) {
    return false;
};

function fnc_interior_ring_n(values, context) {
    return false;
};

function fnc_geometry_n(values, context) {
    return false;
};

function fnc_boundary(values, context) {
    return false;
};

function fnc_line_merge(values, context) {
    return false;
};

function fnc_bounds(values, context) {
    return false;
};

function fnc_num_points(values, context) {
    return false;
};

function fnc_num_interior_rings(values, context) {
    return false;
};

function fnc_num_rings(values, context) {
    return false;
};

function fnc_num_geometries(values, context) {
    return false;
};

function fnc_bounds_width(values, context) {
    return false;
};

function fnc_bounds_height(values, context) {
    return false;
};

function fnc_is_closed(values, context) {
    return false;
};

function fnc_convex_hull(values, context) {
    return false;
};

function fnc_difference(values, context) {
    return false;
};

function fnc_distance(values, context) {
    return false;
};

function fnc_intersection(values, context) {
    return false;
};

function fnc_sym_difference(values, context) {
    return false;
};

function fnc_combine(values, context) {
    return false;
};

function fnc_union(values, context) {
    return false;
};

function fnc_geom_to_wkt(values, context) {
    return false;
};

function fnc_geometry(values, context) {
    return false;
};

function fnc_transform(values, context) {
    return false;
};

function fnc_extrude(values, context) {
    return false;
};

function fnc_order_parts(values, context) {
    return false;
};

function fnc_closest_point(values, context) {
    return false;
};

function fnc_shortest_line(values, context) {
    return false;
};

function fnc_line_interpolate_point(values, context) {
    return false;
};

function fnc_line_interpolate_angle(values, context) {
    return false;
};

function fnc_line_locate_point(values, context) {
    return false;
};

function fnc_angle_at_vertex(values, context) {
    return false;
};

function fnc_distance_to_vertex(values, context) {
    return false;
};

function fnc_uuid(values, context) {
    return false;
};

function fnc_get_feature(values, context) {
    return false;
};

function fnc_layer_property(values, context) {
    return false;
};

function fnc_var(values, context) {
    return false;
};

function fnc_eval(values, context) {
    return false;
};

function fnc_attribute(values, context) {
    return false;
};

function fnc__specialcol_(values, context) {
    return false;
};

function fnc_project_color(values, context) {
    return false;
};



function exp_KN_1_1_2rule0_eval_expression(context) {
    // namjena_detaljno ~ '(001|002|003|004|005|006)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(001|002|003|004|005|006)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(001|002|003|004|005|006)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule1_eval_expression(context) {
    // namjena_detaljno ~ '(051|052|053|054)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(051|052|053|054)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(051|052|053|054)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule2_eval_expression(context) {
    // namjena_detaljno ~ '(101|102|103|104|105|106|107|108|109|110|100)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(101|102|103|104|105|106|107|108|109|110|100)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(101|102|103|104|105|106|107|108|109|110|100)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule3_eval_expression(context) {
    // namjena_detaljno ~ '(211|212|213|850|851)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(211|212|213|850|851)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(211|212|213|850|851)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule4_eval_expression(context) {
    // namjena_detaljno ~ '(260|261|262|263)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(260|261|262|263)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(260|261|262|263)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule5_eval_expression(context) {
    // namjena_detaljno ~ '(281|282|283|284)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(281|282|283|284)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(281|282|283|284)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule6_eval_expression(context) {
    // namjena_detaljno LIKE '%290'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.properties['namjena_detaljno'].indexOf('290') > -1);
    } else {
        return (feature['namjena_detaljno'].indexOf('290') > -1);
    }
}


function exp_KN_1_1_2rule7_eval_expression(context) {
    // namjena_detaljno ~ '(300|301|302)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(300|301|302)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(300|301|302)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule8_eval_expression(context) {
    // namjena_detaljno LIKE '%302'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.properties['namjena_detaljno'].indexOf('302') > -1);
    } else {
        return (feature['namjena_detaljno'].indexOf('302') > -1);
    }
}


function exp_KN_1_1_2rule9_eval_expression(context) {
    // namjena_detaljno ~ '(310|312)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(310|312)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(310|312)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule10_eval_expression(context) {
    // namjena_detaljno ~ '(322|321)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(322|321)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(322|321)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule11_eval_expression(context) {
    // namjena_detaljno ~ '(331)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(331)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(331)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule12_eval_expression(context) {
    // namjena_detaljno ~ '(399)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(399)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(399)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule13_eval_expression(context) {
    // namjena_detaljno ~ '(400|401|402|403)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(400|401|402|403)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(400|401|402|403)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule14_eval_expression(context) {
    // namjena_detaljno ~ '(501|502)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(501|502)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(501|502)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule15_eval_expression(context) {
    // namjena_detaljno ~ '(600|601|602|603|604|605|606|607|608|611)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(600|601|602|603|604|605|606|607|608|611)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(600|601|602|603|604|605|606|607|608|611)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule16_eval_expression(context) {
    // namjena_detaljno ~ '(701|702|703|704|705)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(701|702|703|704|705)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(701|702|703|704|705)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule17_eval_expression(context) {
    // namjena_detaljno ~ '(901|902|905|906|907|908|912|210|220)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(901|902|905|906|907|908|912|210|220)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(901|902|905|906|907|908|912|210|220)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule18_eval_expression(context) {
    // namjena_detaljno ~ '(904|913|923|933)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(904|913|923|933)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(904|913|923|933)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule19_eval_expression(context) {
    // namjena_detaljno ~ '(950)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(950)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(950)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule20_eval_expression(context) {
    // namjena_detaljno LIKE 'Q%'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.properties['namjena_detaljno'].indexOf('Q') > -1);
    } else {
        return (feature['namjena_detaljno'].indexOf('Q') > -1);
    }
}


function exp_KN_1_1_2rule21_eval_expression(context) {
    // namjena_detaljno LIKE 'KN-1-1-5952'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.properties['namjena_detaljno'].indexOf('KN-1-1-5952') > -1);
    } else {
        return (feature['namjena_detaljno'].indexOf('KN-1-1-5952') > -1);
    }
}


function exp_KN_1_1_2rule22_eval_expression(context) {
    // namjena_detaljno LIKE 'Q%'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.properties['namjena_detaljno'].indexOf('Q') > -1);
    } else {
        return (feature['namjena_detaljno'].indexOf('Q') > -1);
    }
}


function exp_KN_1_1_2rule23_eval_expression(context) {
    // namjena_detaljno ~ '(954|955|956|957|958)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(954|955|956|957|958)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(954|955|956|957|958)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule24_eval_expression(context) {
    // namjena_detaljno ~ '(996)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(996)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(996)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule25_eval_expression(context) {
    // namjena_detaljno IS NULL

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.properties['namjena_detaljno']  === null);
    } else {
        return (feature['namjena_detaljno']  === null);
    }
}


function exp_KN_1_1_2rule26_eval_expression(context) {
    // namjena_detaljno ~ '(800|801|802)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(800|801|802)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(800|801|802)/.test(feature['namjena_detaljno']);
    }
}


function exp_KN_1_1_2rule27_eval_expression(context) {
    // namjena_detaljno ~ '(994)$'

    var feature = context.feature;
    
    if (feature.properties) {
        return /(994)/.test(feature.properties['namjena_detaljno']);
    } else {
        return /(994)/.test(feature['namjena_detaljno']);
    }
}