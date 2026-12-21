const {createElement}=require("react");
const {LinearEnergyTriangleArrowsBolt}=require("../icons/LinearEnergyTriangleArrowsBolt.cjs");
const styles={linear:LinearEnergyTriangleArrowsBolt};
function TriangleArrowsBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TriangleArrowsBolt=TriangleArrowsBolt;
