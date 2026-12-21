const {createElement}=require("react");
const {LinearHalloweenFlaskRoundPotion}=require("../icons/LinearHalloweenFlaskRoundPotion.cjs");
const styles={linear:LinearHalloweenFlaskRoundPotion};
function FlaskRoundPotion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FlaskRoundPotion=FlaskRoundPotion;
