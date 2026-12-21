import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '275e9d0676dd4f6fbc05266232e9fee9': {
                        table: 'sys_script_include'
                        id: '275e9d0676dd4f6fbc05266232e9fee9'
                    }
                    assistant: {
                        table: 'sn_aia_agent'
                        id: '7b01f572de41466c834da1f165e17247'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: '8f84c0ea1dbc4c2387e99558f868f5af'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '9a295708d9734f7a9a7e96f2a1e4fc24'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: '6304bd0db1404f2e998160baaa1b92ed'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: '93cc3ecd61e54deeb3ac87738372e1c0'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'bbadaec62f144ade8d1d0d8e3a4f930c'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: '1163c63525fd4bf4baa48d0fabe72c12'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '2fd9b433f9d649469b29e724051cc345'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '77bcaccbc6464bd48d60a98f394f1c5d'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '0c5d05f6da5542139ec480e6a6c06372'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: '1542f438388f47ff9e414d14f5a9c5d7'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '10dc6c44102b42969d32d873418bc62d'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '40e98b73a847432fb35b767692a7ac56'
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
                    protocol: {
                        table: 'sys_ws_operation'
                        id: 'ed883acaf9ac4004a2be2c3b47527ee7'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: '1a3484cb091c4905a6998c0b87e07bfd'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: 'c196aa288ff8424799291b8b3ecff696'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: '32fe88513655452794fb80550454adff'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: '1ad0d95b004e40cf8362cda531de5bd8'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: 'e18deb15706a4297bc2f81e81ad3ddaa'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: 'cdc9879fd3c94d61af0e10df7ceed3a7'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: '3520879aad5e4736b771f063ee39fa03'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: '68e092f3ba8c436a90abde3913b81036'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: 'e71f384d57d04d72af3f5e2ef0b7aafd'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: '60e1e37ce4b84546ad95db2cb2055978'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '05f6ada720a641edb729780c642f360a'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: 'b585d49651ae479fa9c38c3e15e658fd'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: '9d359588627c4ddb95eb0f666ac0189a'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: 'f3d4b72a4a434f02b061cc42371327c0'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: '87273667a0524bf1b50a51c7b5c20126'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'f1b01a50cdea47daa844d66f5f98b85d'
                    }
                    workflow: {
                        table: 'sn_aia_usecase'
                        id: '39a3618c36b54de3b620c2fd476e0ceb'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: '0ec1a802aab44c2bba90599bc44cc2cd'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '073c1b2784e24c9ab7f98844533d1468'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'result_json'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0bcf9129310d48ecae9342ad18b774d0'
                        key: {
                            name: 'x_snc_lp_gate/main.js.map'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '0e3fa8e010304a94853a22311f2df50a'
                        key: {
                            usecase_configuration: '39a3618c36b54de3b620c2fd476e0ceb'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0f3ee7f7c82b4acbb81b444a52f86fbe'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0fc06f705f3c4efdb63821b28b3beb7d'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '123024305302407782019edb47d19041'
                        key: {
                            agent: '7b01f572de41466c834da1f165e17247'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '125f723f196b4b818d7c3204938bbd99'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_db_object'
                        id: '2bbf4783f7064abe8a856c529475d227'
                        key: {
                            name: 'x_snc_lp_gate_review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ebd3139c9784ef0ad0c4ed49f42ed59'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'key_id'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '32117b030ef745789c8c92c6195c2d9f'
                        key: {
                            target_id: '39a3618c36b54de3b620c2fd476e0ceb'
                            version_name: 'Read-only analysis'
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
                        table: 'sys_dictionary'
                        id: '3b8ffa8d35b746f293cfb39a4d874e3e'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'reviewer_id'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '3b9641a00fc8495fb5f8837ba6fe30cd'
                        key: {
                            agent: '7b01f572de41466c834da1f165e17247'
                            tool: 'b6f1b5042ff44481855a748d3b1a84c1'
                            name: 'x_snc_lp_gate_evaluate'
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
                        table: 'sys_documentation'
                        id: '45e1252a620f4769ad3634b8c6fe7f40'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_security_acl_role'
                        id: '4d73cdb337904f55a0caedd9c910be07'
                        key: {
                            sys_security_acl: '0c5d05f6da5542139ec480e6a6c06372'
                            sys_user_role: {
                                id: '59f617a757e14c1bb53a4f3c53244bd8'
                                key: {
                                    name: 'x_snc_lp_gate.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4dc3aa4e4e7649948e8c1abfc83d00c0'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5534a6eb150a43e1af1b272e49ccc976'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5555e2f2abe54f9c8ad6116b2350ee6b'
                        key: {
                            name: 'x_snc_lp_gate.reviewer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5817b4a78d634a3db3108c202fb79077'
                        key: {
                            sys_security_acl: '0c5d05f6da5542139ec480e6a6c06372'
                            sys_user_role: {
                                id: '5555e2f2abe54f9c8ad6116b2350ee6b'
                                key: {
                                    name: 'x_snc_lp_gate.reviewer'
                                }
                            }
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
                        table: 'sys_agent_access_role_configuration'
                        id: '690820488bf845a9b20964a3f40279e9'
                        key: {
                            agent: '39a3618c36b54de3b620c2fd476e0ceb'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '71f34f72cde34b638f206cd365e0e335'
                        key: {
                            sys_security_acl: '0ec1a802aab44c2bba90599bc44cc2cd'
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
                        table: 'sys_documentation'
                        id: '78797d65445c4a8cbb6216a1f321800c'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '7d1b99b419ca4ed5a834e464002cf733'
                        key: {
                            agent: '7b01f572de41466c834da1f165e17247'
                            team: {
                                id: 'f614d74ff7844fdbb4f61d60b74b4bd8'
                                key: {
                                    name: 'Agent Release Gate Reviewers'
                                }
                            }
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
                        table: 'sys_documentation'
                        id: '8e40a81b8bb84168a346cc58ae9bbde3'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8fda62dd853640f8af6c102766833397'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '90974aa41b334eab884fbe2ba05881ba'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'reviewer_id'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '98be447ad935439798f575a16317d9e9'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'snapshot'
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
                        table: 'sn_aia_version'
                        id: '9bd6d2c057be4ccd896a004d62154c08'
                        key: {
                            target_id: '7b01f572de41466c834da1f165e17247'
                            version_name: 'Evidence policy'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'ae84d2a73059486c81ee58e338ea42a5'
                        key: {
                            agent: '7b01f572de41466c834da1f165e17247'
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
                        table: 'sn_aia_tool'
                        id: 'b6f1b5042ff44481855a748d3b1a84c1'
                        key: {
                            name: 'x_snc_lp_gate_evaluate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bee8ef1275ed413ba0e2ebf5723a5125'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'verdict'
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
                        table: 'sys_documentation'
                        id: 'ce8a2e11ebdf479aad432ef6e5c855f3'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'result_json'
                            language: 'en'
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
                        table: 'ua_table_licensing_config'
                        id: 'db338e12f9d94d34b968e55d209462e1'
                        key: {
                            name: 'x_snc_lp_gate_run'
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
                    {
                        table: 'sys_dictionary'
                        id: 'f1c7f872ef88400eb4f9b53a597eead6'
                        key: {
                            name: 'x_snc_lp_gate_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f2e49288cfd04e2abb946c6e9a757df0'
                        key: {
                            name: 'x_snc_lp_gate_run'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'f614d74ff7844fdbb4f61d60b74b4bd8'
                        key: {
                            name: 'Agent Release Gate Reviewers'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f8823ae02859465d981312f4843979c9'
                        key: {
                            name: 'x_snc_lp_gate_review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb010155c18c496d9efa64d21b394916'
                        key: {
                            name: 'x_snc_lp_gate_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fd94b85599904256a017116bcd0b005e'
                        key: {
                            sys_security_acl: '8f84c0ea1dbc4c2387e99558f868f5af'
                            sys_user_role: {
                                id: '59f617a757e14c1bb53a4f3c53244bd8'
                                key: {
                                    name: 'x_snc_lp_gate.requester'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
