const {createElement}=require("react");
const {LinearMedicalHealthHeartAlt}=require("../icons/LinearMedicalHealthHeartAlt.cjs");
const styles={linear:LinearMedicalHealthHeartAlt};
function HeartAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeartAlt=HeartAlt;
