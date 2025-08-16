import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/db';
import Service from './service';

interface ServicePriceOptionAttributes {
  id: number;
  serviceId: number;
  duration: string;
  price: number;
  type: 'Hourly' | 'Weekly' | 'Monthly';
}

interface ServicePriceOptionCreationAttributes extends Optional<ServicePriceOptionAttributes, 'id'> {}

class ServicePriceOption extends Model<ServicePriceOptionAttributes, ServicePriceOptionCreationAttributes> implements ServicePriceOptionAttributes {
  public id!: number;
  public serviceId!: number;
  public duration!: string;
  public price!: number;
  public type!: 'Hourly' | 'Weekly' | 'Monthly';
}

ServicePriceOption.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    serviceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'services', key: 'id' },
      onDelete: 'CASCADE',
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('Hourly', 'Weekly', 'Monthly'),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'ServicePriceOption',
    tableName: 'service_price_options',
    timestamps: false,
  }
);

ServicePriceOption.belongsTo(Service, { foreignKey: 'serviceId' });
Service.hasMany(ServicePriceOption, { foreignKey: 'serviceId' });

export default ServicePriceOption;
