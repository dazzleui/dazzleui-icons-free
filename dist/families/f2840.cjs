const {createElement}=require("react");
const {LinearHalloweenSkullAlt}=require("../icons/LinearHalloweenSkullAlt.cjs");
const styles={linear:LinearHalloweenSkullAlt};
function SkullAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SkullAlt=SkullAlt;
