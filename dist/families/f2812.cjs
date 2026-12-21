const {createElement}=require("react");
const {LinearHalloweenCoffinCross}=require("../icons/LinearHalloweenCoffinCross.cjs");
const styles={linear:LinearHalloweenCoffinCross};
function CoffinCross({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CoffinCross=CoffinCross;
