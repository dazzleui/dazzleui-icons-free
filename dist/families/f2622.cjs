const {createElement}=require("react");
const {LinearEnergySignalStrong}=require("../icons/LinearEnergySignalStrong.cjs");
const styles={linear:LinearEnergySignalStrong};
function SignalStrong({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SignalStrong=SignalStrong;
