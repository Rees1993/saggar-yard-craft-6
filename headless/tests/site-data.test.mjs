import test from 'node:test';
import assert from 'node:assert/strict';
import {date,pagination,localLink,blocks} from '../src/site-data.ts';

test('dates match Craft’s British locale and London daylight-saving offset',()=>{
    assert.deepEqual(date('2026-09-13T10:00:00Z'),{label:'13 Sept 2026',iso:'2026-09-13'});
    assert.deepEqual(date('2026-07-13T10:30:00Z','event'),{label:'Monday 13 July 2026, 11:30',iso:'2026-07-13T11:30:00+01:00'});
    assert.deepEqual(date('2026-11-14T11:00:00Z','event'),{label:'Saturday 14 November 2026, 11:00',iso:'2026-11-14T11:00:00+00:00'});
});
test('pagination retains search and omits page=1',()=>{
    const result=pagination(15,2,'https://museum.example/search',new URLSearchParams('q=clay&page=2'));
    assert.equal(result.previous,'https://museum.example/search?q=clay');
    assert.equal(result.next,'https://museum.example/search?q=clay&page=3');
    assert.equal(result.pages.length,3);
});

test('disabled or unavailable linked elements do not become public actions',()=>{
    const home='https://headless.example'; const primary='https://twig.example';
    assert.equal(localLink({type:'entry',url:primary+'/private',entry:null,asset:null},home,primary),null);
    assert.equal(localLink({type:'entry',url:primary+'/private',entry:{status:'disabled'},asset:null},home,primary),null);
    assert.deepEqual(localLink({type:'entry',url:primary+'/visit',label:'',entry:{status:'live',title:'Visit'},asset:null},home,primary),{url:home+'/visit',label:'Visit'});
    assert.equal(localLink({type:'url',url:primary+'.untrusted.example/visit',entry:null,asset:null},home,primary).url,primary+'.untrusted.example/visit');
});

test('event programmes exclude expired entries and keep the exact cutoff',()=>{
    const event=(title,eventDate)=>({__typename:'event_Entry',id:title,title,uri:title,sectionHandle:'events',section:{name:'Events'},eventDate,postDate:null,summary:null,image:[]});
    const result=blocks([{__typename:'relatedBlock_Entry',id:'programme',heading:'',relatedEntries:[event('Later','2030-01-16T12:00:00Z'),event('Expired','2030-01-15T11:59:59Z'),event('Now','2030-01-15T12:00:00Z')]}],null,'https://headless.example','https://twig.example',Date.parse('2030-01-15T12:00:00Z'));
    assert.equal(result[0].eventList,true);
    assert.deepEqual(result[0].cards.map(c=>c.title),['Now','Later']);
    assert.equal(result[0].cards[0].programmeDate.label,'15 Jan');
    assert.equal(result[0].cards[0].year,'2030');
});

test('portable Markdown is passed through without renderer-specific rewriting',()=>{
    const body='<p><a href="/visit?from=story&amp;lang=en#hours">Visit</a><a href="https://outside.example/story">External</a><img src="https://twig.example/storage/photo.jpg"></p>';
    const result=blocks([{__typename:'textBlock_Entry',id:'intro',heading:'',body}],null,'https://headless.example','https://twig.example',0);
    assert.equal(result[0].body,body);
});
