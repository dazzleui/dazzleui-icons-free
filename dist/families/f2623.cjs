const {createElement}=require("react");
const {LinearEnergySignalWeak}=require("../icons/LinearEnergySignalWeak.cjs");
const styles={linear:LinearEnergySignalWeak};
function SignalWeak({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SignalWeak=SignalWeak;
