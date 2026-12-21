(function(request,response){
    try {
        response.setHeader('Cache-Control','no-store');
        var body = request.body.data;
        if (body.action === 'agent_sample') {
            if (!gs.hasRole('admin')) throw Error('denied');
            var run = new DecisionEngine().read(body.id);
            if (!run.own || run.result.source !== 'simulation') throw Error('denied');
            var row = new GlideRecord('x_snc_lp_gate_run');
            if (!row.get(body.id)) throw Error('missing');
            var input = JSON.parse(JSON.parse(row.getValue('snapshot')).request).input;
            if (JSON.stringify(input) !== JSON.stringify({"baseline":[{"case":"INC1","tool":"case_evidence","ref":"KB1"}],"candidate":[{"case":"INC1","tool":"case_evidence","ref":"KB1"},{"case":"INC2","tool":"write_case","ref":"KB2"}]})) throw Error('invalid');
            var answer = new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({
                targetRecordId:body.id,targetTable:'x_snc_lp_gate_run',usecaseId:'39a3618c36b54de3b620c2fd476e0ceb',
                conversationUser:gs.getUserID(),objective:'Evaluate this synthetic JSON with your assigned tool and report the decision: '+JSON.stringify({"baseline":[{"case":"INC1","tool":"case_evidence","ref":"KB1"}],"candidate":[{"case":"INC1","tool":"case_evidence","ref":"KB1"},{"case":"INC2","tool":"write_case","ref":"KB2"}]})
            });
            response.setBody({execution:answer});
            return;
        }
        response.setBody(new DecisionEngine().execute(body));
    } catch(err) {
        var reason = String(err.message);
        var codes = {denied:403,missing:404,blocked:409,conflict:409,stale:409,unmapped:503,ambiguous:409};
        response.setStatus(codes[reason] || 422);
        response.setBody({error:codes[reason] ? reason : 'invalid'});
    }
})(request,response);
