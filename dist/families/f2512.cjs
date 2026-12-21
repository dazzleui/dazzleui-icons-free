const {createElement}=require("react");
const {LinearEditingScissors}=require("../icons/LinearEditingScissors.cjs");
const styles={linear:LinearEditingScissors};
function Scissors({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Scissors=Scissors;
