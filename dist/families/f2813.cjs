const {createElement}=require("react");
const {LinearHalloweenCoffinOpen}=require("../icons/LinearHalloweenCoffinOpen.cjs");
const styles={linear:LinearHalloweenCoffinOpen};
function CoffinOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CoffinOpen=CoffinOpen;
