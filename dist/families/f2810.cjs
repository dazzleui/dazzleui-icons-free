const {createElement}=require("react");
const {LinearHalloweenCleaverBlood}=require("../icons/LinearHalloweenCleaverBlood.cjs");
const styles={linear:LinearHalloweenCleaverBlood};
function CleaverBlood({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CleaverBlood=CleaverBlood;
