const {createElement}=require("react");
const {LinearEditingHexagonCheck}=require("../icons/LinearEditingHexagonCheck.cjs");
const styles={linear:LinearEditingHexagonCheck};
function HexagonCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HexagonCheck=HexagonCheck;
