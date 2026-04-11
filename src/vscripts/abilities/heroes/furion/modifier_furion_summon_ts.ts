import { BaseModifier, registerModifier } from "../../../lib/dota_ts_adapter";

@registerModifier()
export class modifier_furion_summon_ts extends BaseModifier {
    caster: CDOTA_BaseNPC = this.GetCaster() as CDOTA_BaseNPC;
    ability: CDOTABaseAbility = this.GetAbility() as CDOTABaseAbility;
    parent: CDOTA_BaseNPC = this.GetParent();
    //particle_buff: string = "particles/units/heroes/hero_ringmaster/funnel_cake_ground_anchors.vpcf";

    IsHidden() {
        return true
    }
    IsDebuff() {
        return false
    }
    IsPurgable() {
        return false
    }
    OnDestroy(){
        if(IsServer()){
            this.GetParent().ForceKill(false)
        }
        return 
    }

    // GetEffectName(): string {
    //     return this.particle_buff;
    // }


    DeclareFunctions(): ModifierFunction[] {
        return [
            ModifierFunction.LIFETIME_FRACTION
        ];
    }


}
