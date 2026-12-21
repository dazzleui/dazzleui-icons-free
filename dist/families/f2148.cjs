const {createElement}=require("react");
const {LinearCodingSquareTerminal}=require("../icons/LinearCodingSquareTerminal.cjs");
const styles={linear:LinearCodingSquareTerminal};
function SquareTerminal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareTerminal=SquareTerminal;
