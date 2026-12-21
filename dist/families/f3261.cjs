const {createElement}=require("react");
const {LinearTextFormattingDialpadSquare}=require("../icons/LinearTextFormattingDialpadSquare.cjs");
const styles={linear:LinearTextFormattingDialpadSquare};
function DialpadSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialpadSquare=DialpadSquare;
