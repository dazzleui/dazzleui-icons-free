const {createElement}=require("react");
const {LinearCodingTerminal}=require("../icons/LinearCodingTerminal.cjs");
const styles={linear:LinearCodingTerminal};
function Terminal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Terminal=Terminal;
