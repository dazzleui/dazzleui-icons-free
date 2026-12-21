const {createElement}=require("react");
const {LinearAlertPartyHorn}=require("../icons/LinearAlertPartyHorn.cjs");
const styles={linear:LinearAlertPartyHorn};
function PartyHorn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PartyHorn=PartyHorn;
