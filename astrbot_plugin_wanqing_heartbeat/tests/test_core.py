import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from core import Heartbeat, proactive_gate
def test_loop():
    h=Heartbeat(); assert h.check("a",0)=="new"; assert h.check("a",10)=="watch"; assert h.check("a",200)=="next"; assert h.check("b",201)=="new"
def test_gate():
    assert proactive_gate(20,0,3); assert not proactive_gate(2,0,3); assert not proactive_gate(20,3,3)
