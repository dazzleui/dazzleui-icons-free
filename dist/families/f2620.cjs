const {createElement}=require("react");
const {LinearEnergySignalSteam}=require("../icons/LinearEnergySignalSteam.cjs");
const styles={linear:LinearEnergySignalSteam};
function SignalSteam({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SignalSteam=SignalSteam;
