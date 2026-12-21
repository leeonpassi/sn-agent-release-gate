import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '9a295708d9734f7a9a7e96f2a1e4fc24'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'bbadaec62f144ade8d1d0d8e3a4f930c'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '2fd9b433f9d649469b29e724051cc345'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '77bcaccbc6464bd48d60a98f394f1c5d'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: '1542f438388f47ff9e414d14f5a9c5d7'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '10dc6c44102b42969d32d873418bc62d'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: 'b469692fa7fe4c338a30952f58d4499a'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: '69a16b87d179451c9b2536d369c85416'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '10d8568bc2df42d18c8770228dd0f76f'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'ee6ee0cb7c8b492a9dfadc8a70e81a46'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '142cad5719fc4aada17b6c31f721e0e2'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: '215db05e89314f978031c0ea6b54ff0e'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '05f6ada720a641edb729780c642f360a'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'f1b01a50cdea47daa844d66f5f98b85d'
                    }
                }
                composite: [
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0bcf9129310d48ecae9342ad18b774d0'
                        key: {
                            name: 'x_snc_lp_gate/main.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '228af04afad74f2783e03bd97609ec33'
                        key: {
                            sys_security_acl: '215db05e89314f978031c0ea6b54ff0e'
                            sys_user_role: {
                                id: '59f617a757e14c1bb53a4f3c53244bd8'
                                key: {
                                    name: 'x_snc_lp_gate.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '337088bc31574224a45acf6244aa2eb7'
                        key: {
                            name: 'x_snc_lp_gate/main'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4211d058e05a4a6db10420e316acda91'
                        key: {
                            name: 'x_snc_lp_gate_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ac2e7ed1fa3467aa46f3bfd4b9b8200'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4c2c5a0900434bcca3a58b2db32c9026'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4d12e8f8fb494da3ae4922bfc9fa8b50'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '59f617a757e14c1bb53a4f3c53244bd8'
                        key: {
                            name: 'x_snc_lp_gate.requester'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '64e1d4123e594e979f3b04382a8415de'
                        key: {
                            sys_security_acl: 'ee6ee0cb7c8b492a9dfadc8a70e81a46'
                            sys_user_role: {
                                id: '59f617a757e14c1bb53a4f3c53244bd8'
                                key: {
                                    name: 'x_snc_lp_gate.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '7267c768e41b416f8824ff82f05162f0'
                        key: {
                            endpoint: 'x_snc_lp_gate_workbench.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '80f20c84d7aa4f6da01f9cdf2b5ff8c1'
                        key: {
                            name: 'x_snc_lp_gate_workbench.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '85ce7faa70434e83aa51089700ae0bcc'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a06a7de7d1c488586356ce93f4d1227'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '93b779d694d54266be071411f6e1d524'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99e5f65bd3684229b4855d3a8e1f2515'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b2db119349df4cbeab4e8d6186560f76'
                        key: {
                            name: 'x_snc_lp_gate/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'b45aefdd97364186ba904803e88fcaa8'
                        key: {
                            rest_message: '2fd9b433f9d649469b29e724051cc345'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b5bf7e76f8384ed79e9c567fe8cf0cd7'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c0a5450134c844559ba6e40f60f9093c'
                        key: {
                            application_file: '7267c768e41b416f8824ff82f05162f0'
                            source_artifact: '80f20c84d7aa4f6da01f9cdf2b5ff8c1'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c70b585931e64ca3b9d5f3e5a14abcab'
                        key: {
                            application_file: '0bcf9129310d48ecae9342ad18b774d0'
                            source_artifact: '80f20c84d7aa4f6da01f9cdf2b5ff8c1'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'cd8fcff4123245ffbf95459ffa2f3621'
                        key: {
                            name: 'x_snc_lp_gate/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ce503387d94e4ddd85b15b6361e4158c'
                        key: {
                            application_file: 'cd8fcff4123245ffbf95459ffa2f3621'
                            source_artifact: '80f20c84d7aa4f6da01f9cdf2b5ff8c1'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'cf0f7d8840534a9e810241464c8809e5'
                        key: {
                            application_file: '337088bc31574224a45acf6244aa2eb7'
                            source_artifact: '80f20c84d7aa4f6da01f9cdf2b5ff8c1'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'cf55be2b14974e2c8eb41e1f2f7bcd17'
                        key: {
                            application_file: 'b2db119349df4cbeab4e8d6186560f76'
                            source_artifact: '80f20c84d7aa4f6da01f9cdf2b5ff8c1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd8fbe1f6adec48efb18ccf828e68dc4f'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dee724333f1145409f319168940ae3a6'
                        key: {
                            name: 'x_snc_lp_gate_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e2d5b342090848d1ae09973afdc3eea2'
                        key: {
                            sys_security_acl: 'f1b01a50cdea47daa844d66f5f98b85d'
                            sys_user_role: {
                                id: '59f617a757e14c1bb53a4f3c53244bd8'
                                key: {
                                    name: 'x_snc_lp_gate.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e8b9952a52f84d279e36b3360c8c4fe8'
                        key: {
                            name: 'x_snc_lp_gate_request'
                        }
                    },
                ]
            }
        }
    }
}
