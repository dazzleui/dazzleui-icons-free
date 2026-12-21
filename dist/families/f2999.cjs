const {createElement}=require("react");
const {LinearMedicalHealthWavePulse}=require("../icons/LinearMedicalHealthWavePulse.cjs");
const styles={linear:LinearMedicalHealthWavePulse};
function WavePulse({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WavePulse=WavePulse;
