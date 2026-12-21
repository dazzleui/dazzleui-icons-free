const {createElement}=require("react");
const {LinearEditingSquareDots}=require("../icons/LinearEditingSquareDots.cjs");
const styles={linear:LinearEditingSquareDots};
function SquareDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareDots=SquareDots;
