const {createElement}=require("react");
const {LinearHalloweenScythe}=require("../icons/LinearHalloweenScythe.cjs");
const styles={linear:LinearHalloweenScythe};
function Scythe({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Scythe=Scythe;
