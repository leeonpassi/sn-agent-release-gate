import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: '9d3c188ed428439880485c881fba1100'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'da3c83eee965444ebfe6603d3c56b535'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'd70ecbe78d7f45e98ab1a889ea13952d'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'a05d564a4d68464d936acdfdc34839fd'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '301480598af9431e85f03481244f24fc'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '6aba6e5652e94c8f9834d8082d66172c'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '27ba34041b2149ce85cf60a930d8a730'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '36e5fdb3927445afaa6ecdfc04802ad4'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '3d676a333ded4aba94b73cac145f2d72'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'fb715fb345e04411ba9e06aa3b8da679'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '9393a350c784485299d5e49ac09a8ecc'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'fc10785ac16b43aa8fea40161562103a'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'd5a71e10d4f54c2686d9ce3ab7860d14'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '073663e1685b4369bf1e75b158272ad5'
                        key: {
                            sys_security_acl: 'fb715fb345e04411ba9e06aa3b8da679'
                            sys_user_role: {
                                id: 'e50488899f98406db5af90bb3943c4be'
                                key: {
                                    name: 'x_snc_wf_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0da0565ca55645c096bf475179a282e7'
                        key: {
                            name: 'x_snc_wf_gate/bundle'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '11ba8ce17432474488f4f55639ade0dc'
                        key: {
                            name: 'x_snc_wf_gate_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '190b50a0c9dc49e3923f594671e9b092'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2c7238f5f17842f585814a0706ab189c'
                        key: {
                            sys_security_acl: '6aba6e5652e94c8f9834d8082d66172c'
                            sys_user_role: {
                                id: 'e50488899f98406db5af90bb3943c4be'
                                key: {
                                    name: 'x_snc_wf_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3d46d9c6cd46401e86687acd68ee2412'
                        key: {
                            application_file: 'a1730ce6a588447e9318346e214cd294'
                            source_artifact: '11ba8ce17432474488f4f55639ade0dc'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3dfafde732964d16a46af0ef578ae07e'
                        key: {
                            sys_security_acl: 'fc10785ac16b43aa8fea40161562103a'
                            sys_user_role: {
                                id: 'e50488899f98406db5af90bb3943c4be'
                                key: {
                                    name: 'x_snc_wf_gate.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '50ced620654d4a75bfad00d2f453e748'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '56a7a55f30e34d8e8c7b0fbbe148ce9f'
                        key: {
                            name: 'x_snc_wf_gate_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7631cb0b61304d2eabef062c5579a852'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '82fc599ec39840a69c0bd464a421fbf4'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9d73f90084e4448d83a3dc420802237b'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'a1730ce6a588447e9318346e214cd294'
                        key: {
                            endpoint: 'x_snc_wf_gate_live.do'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'aac3343e5c754416a88a8c73cba1bc3f'
                        key: {
                            name: 'x_snc_wf_gate_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd5ad14ced9d4a9e9ca2859a79a0d9bc'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5810b026c9b48c29c2b4ecdd737d816'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd104a9b78b5640f396261bdc6b98e30c'
                        key: {
                            name: 'x_snc_wf_gate/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db6c5a5ea93d4880bcd12831fc528f3f'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e50488899f98406db5af90bb3943c4be'
                        key: {
                            name: 'x_snc_wf_gate.operator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eaa4ee3570d34dbdb5da189443e8af27'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee0761026ef5439b83ff849dd7c98938'
                        key: {
                            name: 'x_snc_wf_gate_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ef9f60f07417412bb24aae538043cb98'
                        key: {
                            application_file: 'd104a9b78b5640f396261bdc6b98e30c'
                            source_artifact: '11ba8ce17432474488f4f55639ade0dc'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fdd9283e7b51431689b8c846ea17d96e'
                        key: {
                            application_file: '0da0565ca55645c096bf475179a282e7'
                            source_artifact: '11ba8ce17432474488f4f55639ade0dc'
                        }
                    },
                ]
            }
        }
    }
}
