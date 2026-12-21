const {createElement}=require("react");
const {LinearEditingCommand}=require("../icons/LinearEditingCommand.cjs");
const styles={linear:LinearEditingCommand};
function Command({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Command=Command;
