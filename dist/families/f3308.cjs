const {createElement}=require("react");
const {LinearTextFormattingSigma}=require("../icons/LinearTextFormattingSigma.cjs");
const styles={linear:LinearTextFormattingSigma};
function Sigma({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sigma=Sigma;
