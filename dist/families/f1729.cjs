const {createElement}=require("react");
const {LinearAlertPartyBell}=require("../icons/LinearAlertPartyBell.cjs");
const styles={linear:LinearAlertPartyBell};
function PartyBell({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PartyBell=PartyBell;
