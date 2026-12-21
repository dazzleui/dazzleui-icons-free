const {createElement}=require("react");
const {LinearMedicalHealthCircleRadiation}=require("../icons/LinearMedicalHealthCircleRadiation.cjs");
const styles={linear:LinearMedicalHealthCircleRadiation};
function CircleRadiation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleRadiation=CircleRadiation;
