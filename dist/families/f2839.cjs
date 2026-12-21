const {createElement}=require("react");
const {LinearHalloweenSkullAlt1}=require("../icons/LinearHalloweenSkullAlt1.cjs");
const styles={linear:LinearHalloweenSkullAlt1};
function SkullAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SkullAlt1=SkullAlt1;
