import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '40c1b8d233fb516c9e96fc71a5560822': {
                        table: 'sn_aia_agent'
                        id: '40c1b8d233fb516c9e96fc71a5560822'
                    }
                    '8b117032bfde5fcbabe782658684958f': {
                        table: 'sn_aia_usecase'
                        id: '8b117032bfde5fcbabe782658684958f'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '11edf3f4459c4d3da26e4583e2be45aa'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '5498b1f0f6814699b825405207b6b228'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '174ffaaa32314421a84c20b715e5127d'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '0534f76c44074b1bb932f9d9a708b0d2'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'cd039691ea6a48568327c64552e68fda'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: 'e993966f5cfa44df9b149b270d85e3bc'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '10eeb3654d74478f89a013fad44dfda0'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '54414039f8a641beaea18b6f000e0f75'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '16fce29f2edb4f45850e62f3246639e0'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '3bfc4d3731cc46859b8c594e8403b513'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '5c9bfb1964d2486b886bb5e1c76fd924'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '3c5ebeabeb324c4f91912124a883dcb5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'dc9bed84bdab471a9f5234e5c7357b00'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '74484b050f7343bcb9ed3284447afbe1'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '03d7d37777394a0c9b8cc3cfc38ae2bb'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '2cc5188f681a466e9e99eafea191ce34'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '431853d0a01a4e6c953204e9b8abfb4b'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '02a78a7a130b49b3bac60e6f0cd25feb'
                        key: {
                            name: 'x_snc_ai_gate_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '06d7055dd3f342f781dd51e2a6d4e13f'
                        key: {
                            sys_security_acl: '54414039f8a641beaea18b6f000e0f75'
                            sys_user_role: {
                                id: 'e106b4ae9e824434a791561268dd2cc3'
                                key: {
                                    name: 'x_snc_ai_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '0819f2e37ce844d7b92783f23a6f6ebe'
                        key: {
                            agent: '40c1b8d233fb516c9e96fc71a5560822'
                            tool: 'a36d68ca953449caad2c7ea1a3b2a0d8'
                            name: 'x_snc_ai_gate_inspect'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '0c17c8c1ccd1442db6bd23613a5b8fa0'
                        key: {
                            usecase_configuration: '8b117032bfde5fcbabe782658684958f'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '173791ded36b448ca87d4bd70272ef92'
                        key: {
                            name: 'x_snc_ai_gate_brief'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18765632464146cbbf9ad9da7573387d'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1d41a0baeeba4232a02b001527a69f46'
                        key: {
                            sys_security_acl: '10eeb3654d74478f89a013fad44dfda0'
                            sys_user_role: {
                                id: 'e106b4ae9e824434a791561268dd2cc3'
                                key: {
                                    name: 'x_snc_ai_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e3d3d371ab84f3f85e4150efc2f02ab'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '24d97cc1227748aab47f1564ec44ae89'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '2545cd3ec9334ea2907ec703b13805bf'
                        key: {
                            application_file: '5b1f0ff4a09d47ac9c940b713d6f5f9a'
                            source_artifact: '02a78a7a130b49b3bac60e6f0cd25feb'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '312ef71c48b44541b3ed598ac534fccd'
                        key: {
                            agent: '40c1b8d233fb516c9e96fc71a5560822'
                            team: {
                                id: 'ea3ea95e0b9d4be8983179c2cfc453a1'
                                key: {
                                    name: 'Agent Release Gate specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '372a8748e023498f974dee3165760cc2'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '3a1b8f9fd0314fec8da322cdf397ab33'
                        key: {
                            target_id: '8b117032bfde5fcbabe782658684958f'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '3d59bf833c824939b3902e79d6e831c4'
                        key: {
                            agent: '40c1b8d233fb516c9e96fc71a5560822'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '53849bf3314b47b7a1a98207e610a097'
                        key: {
                            target_id: '40c1b8d233fb516c9e96fc71a5560822'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5a0b6198badf4e11816d49e24b73784d'
                        key: {
                            name: 'x_snc_ai_gate_case'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '5b1f0ff4a09d47ac9c940b713d6f5f9a'
                        key: {
                            name: 'x_snc_ai_gate/bundle.js.map'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '67e8fa1c49a043a78613faa953a41347'
                        key: {
                            name: 'x_snc_ai_gate_case'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '68b2a7a04a664021b85b1c1a9758118f'
                        key: {
                            name: 'x_snc_ai_gate/bundle'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '6cad814b46854d0e864d9c51a38a968d'
                        key: {
                            agent: '40c1b8d233fb516c9e96fc71a5560822'
                            tool: '173791ded36b448ca87d4bd70272ef92'
                            name: 'x_snc_ai_gate_brief'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '77efc8e79ac8403a94318d7fd7769994'
                        key: {
                            endpoint: 'x_snc_ai_gate_assist.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '847bb3949a264ce6a3783c2f26e0225a'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '87dd88df670c410f985125ac5b445563'
                        key: {
                            sys_security_acl: '74484b050f7343bcb9ed3284447afbe1'
                            sys_user_role: {
                                id: 'e106b4ae9e824434a791561268dd2cc3'
                                key: {
                                    name: 'x_snc_ai_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '894b134ffece498a999cdbe100c11dd3'
                        key: {
                            application_file: '77efc8e79ac8403a94318d7fd7769994'
                            source_artifact: '02a78a7a130b49b3bac60e6f0cd25feb'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8e5e372a9dca4a4abb60a16c6af660d8'
                        key: {
                            sys_security_acl: '3c5ebeabeb324c4f91912124a883dcb5'
                            sys_user_role: {
                                id: 'e106b4ae9e824434a791561268dd2cc3'
                                key: {
                                    name: 'x_snc_ai_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '942fe7cc2aef4d74b5d38690cb400758'
                        key: {
                            agent: '40c1b8d233fb516c9e96fc71a5560822'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'a36d68ca953449caad2c7ea1a3b2a0d8'
                        key: {
                            name: 'x_snc_ai_gate_inspect'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ae9c66d6246749c4a2dd6a7216d43a3f'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b101844dcc1541748a042faf5cf6e631'
                        key: {
                            application_file: '68b2a7a04a664021b85b1c1a9758118f'
                            source_artifact: '02a78a7a130b49b3bac60e6f0cd25feb'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b5941312a0f84c12a54798ec47737cf1'
                        key: {
                            sys_security_acl: '11edf3f4459c4d3da26e4583e2be45aa'
                            sys_user_role: {
                                id: 'e106b4ae9e824434a791561268dd2cc3'
                                key: {
                                    name: 'x_snc_ai_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'bc5d3ecc6fc54258808d8fc06953c8ad'
                        key: {
                            agent: '8b117032bfde5fcbabe782658684958f'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c194678b877b49e08acc272e83afd874'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cb2599d3b4c74605a2f323e98d6ba356'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e106b4ae9e824434a791561268dd2cc3'
                        key: {
                            name: 'x_snc_ai_gate.operator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e58d67fe7be84e7eb957aad4618e5113'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'ea3ea95e0b9d4be8983179c2cfc453a1'
                        key: {
                            name: 'Agent Release Gate specialists'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6b468e5b0d84f5bac48fd9f6f8abf26'
                        key: {
                            name: 'x_snc_ai_gate_case'
                            element: 'disposition'
                        }
                    },
                ]
            }
        }
    }
}
