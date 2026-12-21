const {createElement}=require("react");
const {LinearEnergySignal}=require("../icons/LinearEnergySignal.cjs");
const styles={linear:LinearEnergySignal};
function Signal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Signal=Signal;
