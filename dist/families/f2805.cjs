const {createElement}=require("react");
const {LinearHalloweenCandyAlt}=require("../icons/LinearHalloweenCandyAlt.cjs");
const styles={linear:LinearHalloweenCandyAlt};
function CandyAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CandyAlt=CandyAlt;
