import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PetSelector = ({ 
  pets, 
  selectedPet, 
  onPetChange, 
  onAddPet 
}) => {
  if (!pets || pets?.length === 0) {
    return (
      <div className="bg-card rounded-xl p-6 shadow-card border border-border text-center">
        <Icon name="Heart" size={48} className="text-muted-foreground mx-auto mb-4" />
        <h3 className="font-heading font-semibold text-foreground mb-2">
          No Pets Added
        </h3>
        <p className="text-muted-foreground mb-4">
          Add your first pet to start tracking activities
        </p>
        <Button variant="outline" iconName="Plus" onClick={onAddPet}>
          Add Pet
        </Button>
      </div>
    );
  }

  if (pets?.length === 1) {
    const pet = pets?.[0];
    return (
      <div className="bg-card rounded-xl p-4 shadow-card border border-border">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon name="Heart" size={20} className="text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="font-heading font-semibold text-foreground">
              {pet?.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {pet?.breed} • {pet?.age} years old
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl p-4 shadow-card border border-border">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-heading font-semibold text-foreground">
          Select Pet
        </h2>
        <Button variant="ghost" size="sm" iconName="Plus" onClick={onAddPet}>
          Add
        </Button>
      </div>
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {pets?.map((pet) => (
          <button
            key={pet?.id}
            onClick={() => onPetChange(pet)}
            className={`
              flex-shrink-0 flex items-center space-x-2 px-3 py-2 rounded-lg
              transition-smooth border
              ${selectedPet?.id === pet?.id
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background text-foreground border-border hover:bg-muted'
              }
            `}
          >
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center
              ${selectedPet?.id === pet?.id
                ? 'bg-primary-foreground/20'
                : 'bg-primary/10'
              }
            `}>
              <Icon 
                name="Heart" 
                size={16} 
                className={selectedPet?.id === pet?.id ? 'text-primary-foreground' : 'text-primary'}
              />
            </div>
            <span className="text-sm font-medium whitespace-nowrap">
              {pet?.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PetSelector;