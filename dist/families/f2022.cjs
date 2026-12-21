const {createElement}=require("react");
const {LinearBusinessMemoCheck}=require("../icons/LinearBusinessMemoCheck.cjs");
const styles={linear:LinearBusinessMemoCheck};
function MemoCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MemoCheck=MemoCheck;
